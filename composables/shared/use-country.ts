export default function () {
  const { t } = useI18n();

  const state = reactive({
    items: [
      {
        name: "Afghanistan",
        value: "Afghanistan",
      },
      {
        name: "Albania",
        value: "Albania",
      },
      {
        name: "Algeria",
        value: "Algeria",
      },
      {
        name: "American Samoa",
        value: "American Samoa",
      },
      {
        name: "Andorra",
        value: "Andorra",
      },
      {
        name: "Angola",
        value: "Angola",
      },
      {
        name: "Anguilla",
        value: "Anguilla",
      },
      {
        name: "Antigua",
        value: "Antigua",
      },
      {
        name: "Argentina",
        value: "Argentina",
      },
      {
        name: "Armenia",
        value: "Armenia",
      },
      {
        name: "Aruba",
        value: "Aruba",
      },
      {
        name: "Australia",
        value: "Australia",
      },
      {
        name: "Austria",
        value: "Austria",
      },
      {
        name: "Azerbaijan",
        value: "Azerbaijan",
      },
      {
        name: "Bahrain",
        value: "Bahrain",
      },
      {
        name: "Bangladesh",
        value: "Bangladesh",
      },
      {
        name: "Barbados",
        value: "Barbados",
      },
      {
        name: "Belarus",
        value: "Belarus",
      },
      {
        name: "Belgium",
        value: "Belgium",
      },
      {
        name: "Belize",
        value: "Belize",
      },
      {
        name: "Benin",
        value: "Benin",
      },
      {
        name: "Bermuda",
        value: "Bermuda",
      },
      {
        name: "Bhutan",
        value: "Bhutan",
      },
      {
        name: "Bolivia",
        value: "Bolivia",
      },
      {
        name: "Bosnia and Herzegovina",
        value: "Bosnia and Herzegovina",
      },
      {
        name: "Botswana",
        value: "Botswana",
      },
      {
        name: "Brazil",
        value: "Brazil",
      },
      {
        name: "British Indian Ocean Territory",
        value: "British Indian Ocean Territory",
      },
      {
        name: "British Virgin Islands",
        value: "British Virgin Islands",
      },
      {
        name: "Brunei",
        value: "Brunei",
      },
      {
        name: "Bulgaria",
        value: "Bulgaria",
      },
      {
        name: "Burkina Faso",
        value: "Burkina Faso",
      },
      {
        name: "Burma Myanmar",
        value: "Burma Myanmar",
      },
      {
        name: "Burundi",
        value: "Burundi",
      },
      {
        name: "Cambodia",
        value: "Cambodia",
      },
      {
        name: "Cameroon",
        value: "Cameroon",
      },
      {
        name: "Canada",
        value: "Canada",
      },
      {
        name: "Cape Verde",
        value: "Cape Verde",
      },
      {
        name: "Cayman Islands",
        value: "Cayman Islands",
      },
      {
        name: "Central African Republic",
        value: "Central African Republic",
      },
      {
        name: "Chad",
        value: "Chad",
      },
      {
        name: "Chile",
        value: "Chile",
      },
      {
        name: "China",
        value: "China",
      },
      {
        name: "Colombia",
        value: "Colombia",
      },
      {
        name: "Comoros",
        value: "Comoros",
      },
      {
        name: "Cook Islands",
        value: "Cook Islands",
      },
      {
        name: "Costa Rica",
        value: "Costa Rica",
      },
      {
        name: "Côte d'Ivoire",
        value: "Côte d'Ivoire",
      },
      {
        name: "Croatia",
        value: "Croatia",
      },
      {
        name: "Cuba",
        value: "Cuba",
      },
      {
        name: "Cyprus",
        value: "Cyprus",
      },
      {
        name: "Czech Republic",
        value: "Czech Republic",
      },
      {
        name: "Democratic Republic of Congo",
        value: "Democratic Republic of Congo",
      },
      {
        name: "Denmark",
        value: "Denmark",
      },
      {
        name: "Djibouti",
        value: "Djibouti",
      },
      {
        name: "Dominica",
        value: "Dominica",
      },
      {
        name: "Dominican Republic",
        value: "Dominican Republic",
      },
      {
        name: "Ecuador",
        value: "Ecuador",
      },
      {
        name: "Egypt",
        value: "Egypt",
      },
      {
        name: "El Salvador",
        value: "El Salvador",
      },
      {
        name: "Equatorial Guinea",
        value: "Equatorial Guinea",
      },
      {
        name: "Eritrea",
        value: "Eritrea",
      },
      {
        name: "Estonia",
        value: "Estonia",
      },
      {
        name: "Ethiopia",
        value: "Ethiopia",
      },
      {
        name: "Falkland Islands",
        value: "Falkland Islands",
      },
      {
        name: "Faroe Islands",
        value: "Faroe Islands",
      },
      {
        name: "Federated States of Micronesia",
        value: "Federated States of Micronesia",
      },
      {
        name: "Fiji",
        value: "Fiji",
      },
      {
        name: "Finland",
        value: "Finland",
      },
      {
        name: "France",
        value: "France",
      },
      {
        name: "French Guiana",
        value: "French Guiana",
      },
      {
        name: "French Polynesia",
        value: "French Polynesia",
      },
      {
        name: "Gabon",
        value: "Gabon",
      },
      {
        name: "Georgia",
        value: "Georgia",
      },
      {
        name: "Germany",
        value: "Germany",
      },
      {
        name: "Ghana",
        value: "Ghana",
      },
      {
        name: "Gibraltar",
        value: "Gibraltar",
      },
      {
        name: "Greece",
        value: "Greece",
      },
      {
        name: "Greenland",
        value: "Greenland",
      },
      {
        name: "Grenada",
        value: "Grenada",
      },
      {
        name: "Guadeloupe",
        value: "Guadeloupe",
      },
      {
        name: "Guam",
        value: "Guam",
      },
      {
        name: "Guatemala",
        value: "Guatemala",
      },
      {
        name: "Guinea",
        value: "Guinea",
      },
      {
        name: "Guinea-Bissau",
        value: "Guinea-Bissau",
      },
      {
        name: "Guyana",
        value: "Guyana",
      },
      {
        name: "Haiti",
        value: "Haiti",
      },
      {
        name: "Honduras",
        value: "Honduras",
      },
      {
        name: "Hong Kong",
        value: "Hong Kong",
      },
      {
        name: "Hungary",
        value: "Hungary",
      },
      {
        name: "Iceland",
        value: "Iceland",
      },
      {
        name: "India",
        value: "India",
      },
      {
        name: "Indonesia",
        value: "Indonesia",
      },
      {
        name: "Iran",
        value: "Iran",
      },
      {
        name: "Iraq",
        value: "Iraq",
      },
      {
        name: "Ireland",
        value: "Ireland",
      },
      {
        name: "Israel",
        value: "Israel",
      },
      {
        name: "Italy",
        value: "Italy",
      },
      {
        name: "Jamaica",
        value: "Jamaica",
      },
      {
        name: "Japan",
        value: "Japan",
      },
      {
        name: "Jordan",
        value: "Jordan",
      },
      {
        name: "Kazakhstan",
        value: "Kazakhstan",
      },
      {
        name: "Kenya",
        value: "Kenya",
      },
      {
        name: "Kiribati",
        value: "Kiribati",
      },
      {
        name: "Kosovo",
        value: "Kosovo",
      },
      {
        name: "Kuwait",
        value: "Kuwait",
      },
      {
        name: "Kyrgyzstan",
        value: "Kyrgyzstan",
      },
      {
        name: "Laos",
        value: "Laos",
      },
      {
        name: "Latvia",
        value: "Latvia",
      },
      {
        name: "Lebanon",
        value: "Lebanon",
      },
      {
        name: "Lesotho",
        value: "Lesotho",
      },
      {
        name: "Liberia",
        value: "Liberia",
      },
      {
        name: "Libya",
        value: "Libya",
      },
      {
        name: "Liechtenstein",
        value: "Liechtenstein",
      },
      {
        name: "Lithuania",
        value: "Lithuania",
      },
      {
        name: "Luxembourg",
        value: "Luxembourg",
      },
      {
        name: "Macau",
        value: "Macau",
      },
      {
        name: "Macedonia",
        value: "Macedonia",
      },
      {
        name: "Madagascar",
        value: "Madagascar",
      },
      {
        name: "Malawi",
        value: "Malawi",
      },
      {
        name: "Malaysia",
        value: "Malaysia",
      },
      {
        name: "Maldives",
        value: "Maldives",
      },
      {
        name: "Mali",
        value: "Mali",
      },
      {
        name: "Malta",
        value: "Malta",
      },
      {
        name: "Marshall Islands",
        value: "Marshall Islands",
      },
      {
        name: "Martinique",
        value: "Martinique",
      },
      {
        name: "Mauritania",
        value: "Mauritania",
      },
      {
        name: "Mauritius",
        value: "Mauritius",
      },
      {
        name: "Mayotte",
        value: "Mayotte",
      },
      {
        name: "Mexico",
        value: "Mexico",
      },
      {
        name: "Moldova",
        value: "Moldova",
      },
      {
        name: "Monaco",
        value: "Monaco",
      },
      {
        name: "Mongolia",
        value: "Mongolia",
      },
      {
        name: "Montenegro",
        value: "Montenegro",
      },
      {
        name: "Montserrat",
        value: "Montserrat",
      },
      {
        name: "Morocco",
        value: "Morocco",
      },
      {
        name: "Mozambique",
        value: "Mozambique",
      },
      {
        name: "Namibia",
        value: "Namibia",
      },
      {
        name: "Nauru",
        value: "Nauru",
      },
      {
        name: "Nepal",
        value: "Nepal",
      },
      {
        name: "Netherlands",
        value: "Netherlands",
      },
      {
        name: "Netherlands Antilles",
        value: "Netherlands Antilles",
      },
      {
        name: "New Caledonia",
        value: "New Caledonia",
      },
      {
        name: "New Zealand",
        value: "New Zealand",
      },
      {
        name: "Nicaragua",
        value: "Nicaragua",
      },
      {
        name: "Niger",
        value: "Niger",
      },
      {
        name: "Nigeria",
        value: "Nigeria",
      },
      {
        name: "Niue",
        value: "Niue",
      },
      {
        name: "Norfolk Island",
        value: "Norfolk Island",
      },
      {
        name: "North Korea",
        value: "North Korea",
      },
      {
        name: "Northern Mariana Islands",
        value: "Northern Mariana Islands",
      },
      {
        name: "Norway",
        value: "Norway",
      },
      {
        name: "Oman",
        value: "Oman",
      },
      {
        name: "Pakistan",
        value: "Pakistan",
      },
      {
        name: "Palau",
        value: "Palau",
      },
      {
        name: "Palestine",
        value: "Palestine",
      },
      {
        name: "Panama",
        value: "Panama",
      },
      {
        name: "Papua New Guinea",
        value: "Papua New Guinea",
      },
      {
        name: "Paraguay",
        value: "Paraguay",
      },
      {
        name: "Peru",
        value: "Peru",
      },
      {
        name: "Philippines",
        value: "Philippines",
      },
      {
        name: "Poland",
        value: "Poland",
      },
      {
        name: "Portugal",
        value: "Portugal",
      },
      {
        name: "Puerto Rico",
        value: "Puerto Rico",
      },
      {
        name: "Qatar",
        value: "Qatar",
      },
      {
        name: "Republic of the Congo",
        value: "Republic of the Congo",
      },
      {
        name: "Réunion",
        value: "Réunion",
      },
      {
        name: "Romania",
        value: "Romania",
      },
      {
        name: "Russia",
        value: "Russia",
      },
      {
        name: "Rwanda",
        value: "Rwanda",
      },
      {
        name: "Saint Barthélemy",
        value: "Saint Barthélemy",
      },
      {
        name: "Saint Helena",
        value: "Saint Helena",
      },
      {
        name: "Saint Kitts and Nevis",
        value: "Saint Kitts and Nevis",
      },
      {
        name: "Saint Martin",
        value: "Saint Martin",
      },
      {
        name: "Saint Pierre and Miquelon",
        value: "Saint Pierre and Miquelon",
      },
      {
        name: "Saint Vincent and the Grenadines",
        value: "Saint Vincent and the Grenadines",
      },
      {
        name: "Samoa",
        value: "Samoa",
      },
      {
        name: "San Marino",
        value: "San Marino",
      },
      {
        name: "São Tomé and Príncipe",
        value: "São Tomé and Príncipe",
      },
      {
        name: "Saudi Arabia",
        value: "Saudi Arabia",
      },
      {
        name: "Senegal",
        value: "Senegal",
      },
      {
        name: "Serbia",
        value: "Serbia",
      },
      {
        name: "Seychelles",
        value: "Seychelles",
      },
      {
        name: "Sierra Leone",
        value: "Sierra Leone",
      },
      {
        name: "Singapore",
        value: "Singapore",
      },
      {
        name: "Slovakia",
        value: "Slovakia",
      },
      {
        name: "Slovenia",
        value: "Slovenia",
      },
      {
        name: "Solomon Islands",
        value: "Solomon Islands",
      },
      {
        name: "Somalia",
        value: "Somalia",
      },
      {
        name: "South Africa",
        value: "South Africa",
      },
      {
        name: "South Korea",
        value: "South Korea",
      },
      {
        name: "Spain",
        value: "Spain",
      },
      {
        name: "Sri Lanka",
        value: "Sri Lanka",
      },
      {
        name: "St. Lucia",
        value: "St. Lucia",
      },
      {
        name: "Sudan",
        value: "Sudan",
      },
      {
        name: "Suriname",
        value: "Suriname",
      },
      {
        name: "Swaziland",
        value: "Swaziland",
      },
      {
        name: "Sweden",
        value: "Sweden",
      },
      {
        name: "Switzerland",
        value: "Switzerland",
      },
      {
        name: "Syria",
        value: "Syria",
      },
      {
        name: "Taiwan",
        value: "Taiwan",
      },
      {
        name: "Tajikistan",
        value: "Tajikistan",
      },
      {
        name: "Tanzania",
        value: "Tanzania",
      },
      {
        name: "Thailand",
        value: "Thailand",
      },
      {
        name: "The Bahamas",
        value: "The Bahamas",
      },
      {
        name: "The Gambia",
        value: "The Gambia",
      },
      {
        name: "Timor-Leste",
        value: "Timor-Leste",
      },
      {
        name: "Togo",
        value: "Togo",
      },
      {
        name: "Tokelau",
        value: "Tokelau",
      },
      {
        name: "Tonga",
        value: "Tonga",
      },
      {
        name: "Trinidad and Tobago",
        value: "Trinidad and Tobago",
      },
      {
        name: "Tunisia",
        value: "Tunisia",
      },
      {
        name: "Turkey",
        value: "Turkey",
      },
      {
        name: "Turkmenistan",
        value: "Turkmenistan",
      },
      {
        name: "Turks and Caicos Islands",
        value: "Turks and Caicos Islands",
      },
      {
        name: "Tuvalu",
        value: "Tuvalu",
      },
      {
        name: "Uganda",
        value: "Uganda",
      },
      {
        name: "Ukraine",
        value: "Ukraine",
      },
      {
        name: "United Arab Emirates",
        value: "United Arab Emirates",
      },
      {
        name: "United Kingdom",
        value: "United Kingdom",
      },
      {
        name: "United States",
        value: "United States",
      },
      {
        name: "Uruguay",
        value: "Uruguay",
      },
      {
        name: "US Virgin Islands",
        value: "US Virgin Islands",
      },
      {
        name: "Uzbekistan",
        value: "Uzbekistan",
      },
      {
        name: "Vanuatu",
        value: "Vanuatu",
      },
      {
        name: "Vatican City",
        value: "Vatican City",
      },
      {
        name: "Venezuela",
        value: "Venezuela",
      },
      {
        name: "Vietnam",
        value: "Vietnam",
      },
      {
        name: "Wallis and Futuna",
        value: "Wallis and Futuna",
      },
      {
        name: "Yemen",
        value: "Yemen",
      },
      {
        name: "Zambia",
        value: "Zambia",
      },
      {
        name: "Zimbabwe",
        value: "Zimbabwe",
      },
    ],
  });

  return {
    ...toRefs(state),
  };
}
