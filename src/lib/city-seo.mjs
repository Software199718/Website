export const CITY_SEO = {
  "bengaluru": {
    "name": "Bengaluru",
    "searchName": "Bangalore",
    "cityNames": [
      "bangalore",
      "bengaluru"
    ],
    "local": "Across Bengaluru, compare travel time to Jalahalli, Jayanagar, Bommanahalli, Kengeri, Malleswaram, T. Dasarahalli and Vijayanagar. If you are coming from Yelahanka or Vidyaranyapura, check the Jalahalli and T. Dasarahalli locations on the map before travelling.",
    "language": "kn",
    "localHeading": "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಹಳೆಯ ಚಿನ್ನ ಮಾರಾಟ",
    "localText": "ಚಿನ್ನದ ತೂಕ, ಶುದ್ಧತೆ ಮತ್ತು ಖರೀದಿ ದರವನ್ನು ತಿಳಿದುಕೊಂಡ ನಂತರ ಮಾರಾಟದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಿ. ಹತ್ತಿರದ ಶಾಖೆಯ ವಿಳಾಸ ಮತ್ತು ಸಮಯವನ್ನು ನೋಡಿ. ಮನೆಗೆ ಬಂದು ಮೌಲ್ಯಮಾಪನ ಮಾಡುವ ಸೇವೆ ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಲಭ್ಯವಿದೆಯೇ ಎಂದು ವಿಚಾರಿಸಿ."
  },
  "chennai": {
    "name": "Chennai",
    "searchName": "Chennai",
    "cityNames": [
      "chennai"
    ],
    "local": "Our T. Nagar branch is on Duraisamy Road. If you are travelling from West Mambalam, Kodambakkam or Nungambakkam, open the branch map to plan your trip. For customers in Velachery or Adyar, check doorstep valuation coverage before making arrangements.",
    "language": "ta",
    "localHeading": "சென்னையில் பழைய தங்கம் விற்பனை",
    "localText": "பழைய தங்கத்தை விற்கும் முன் அதன் எடை, தூய்மை மற்றும் வாங்கும் விலையை அறிந்துகொள்ளுங்கள். தி. நகர் கிளையின் முகவரி மற்றும் நேரத்தைப் பார்க்கவும். வீட்டிலேயே மதிப்பீடு செய்யும் சேவை உங்கள் பகுதியில் உள்ளதா என்று விசாரிக்கவும்."
  },
  "hosur": {
    "name": "Hosur",
    "searchName": "Hosur",
    "cityNames": [
      "hosur"
    ],
    "local": "The Hosur branch is on Taluk Office Road, opposite Vasanth & Co. If you are travelling from SIPCOT, the bus stand or a nearby industrial area, check the map and branch hours before your visit. Call ahead if your work shift limits the time available for valuation.",
    "language": "ta",
    "localHeading": "ஓசூரில் பழைய தங்கம் விற்பனை",
    "localText": "தாலுகா அலுவலக சாலையில் உள்ள கிளைக்கு வருவதற்கு முன் நேரத்தையும் தேவையான ஆவணங்களையும் சரிபார்க்கவும். தங்கத்தின் எடை மற்றும் தூய்மையின் அடிப்படையில் மதிப்பீடு செய்யப்படும்."
  }
};
export const CITY_ROUTES = Object.keys(CITY_SEO).flatMap(city => ["/sell-gold-" + city, "/gold-rate/" + city]);
