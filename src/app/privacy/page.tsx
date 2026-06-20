"use client";

import React from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useState, useEffect, Suspense } from "react";
import { BlogSidebar } from "@/components/site/BlogSidebar";
import { useTranslation } from "@/lib/i18n";

const privacyContent: Record<
  string,
  {
    title: string;
    subtitle: string;
    sections: { title: string; body: React.ReactNode }[];
  }
> = {
  en: {
    title: "Privacy Policy",
    subtitle: "How My Job Campus protects your information",
    sections: [
      {
        title: "Who we are",
        body: (
          <p>
            Our website address is:{" "}
            <a
              href="https://myjobcampus.com"
              className="text-primary hover:underline font-semibold"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://myjobcampus.com
            </a>
            .
          </p>
        ),
      },
      {
        title: "Comments",
        body: (
          <div className="space-y-3">
            <p>
              When visitors leave comments on the site we collect the data shown in the comments
              form, and also the visitor's IP address and browser user agent string to help spam
              detection.
            </p>
            <p>
              An anonymized string created from your email address (also called a hash) may be
              provided to the Gravatar service to see if you are using it. The Gravatar service
              privacy policy is available here:{" "}
              <a
                href="https://automattic.com/privacy/"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noreferrer noopener"
              >
                https://automattic.com/privacy/
              </a>
              . After approval of your comment, your profile picture is visible to the public in
              the context of your comment.
            </p>
          </div>
        ),
      },
      {
        title: "Media",
        body: (
          <p>
            If you upload images to the website, you should avoid uploading images with embedded
            location data (EXIF GPS) included. Visitors to the website can download and extract
            any location data from images on the website.
          </p>
        ),
      },
      {
        title: "Cookies",
        body: (
          <div className="space-y-3">
            <p>
              If you leave a comment on our site you may opt-in to saving your name, email address
              and website in cookies. These are for your convenience so that you do not have to
              fill in your details again when you leave another comment. These cookies will last
              for one year.
            </p>
            <p>
              If you visit our login page, we will set a temporary cookie to determine if your
              browser accepts cookies. This cookie contains no personal data and is discarded when
              you close your browser.
            </p>
            <p>
              When you log in, we will also set up several cookies to save your login information
              and your screen display choices. Login cookies last for two days, and screen options
              cookies last for a year. If you select "Remember Me", your login will persist for
              two weeks. If you log out of your account, the login cookies will be removed.
            </p>
            <p>
              If you edit or publish an article, an additional cookie will be saved in your
              browser. This cookie includes no personal data and simply indicates the post ID of
              the article you just edited. It expires after 1 day.
            </p>
          </div>
        ),
      },
      {
        title: "Embedded content from other websites",
        body: (
          <div className="space-y-3">
            <p>
              Articles on this site may include embedded content (e.g. videos, images, articles,
              etc.). Embedded content from other websites behaves in the exact same way as if the
              visitor has visited the other website.
            </p>
            <p>
              These websites may collect data about you, use cookies, embed additional third-party
              tracking, and monitor your interaction with that embedded content, including
              tracking your interaction with the embedded content if you have an account and are
              logged in to that website.
            </p>
          </div>
        ),
      },
      {
        title: "Who we share your data with",
        body: (
          <p>
            If you request a password reset, your IP address will be included in the reset
            email.
          </p>
        ),
      },
      {
        title: "How long we retain your data",
        body: (
          <div className="space-y-3">
            <p>
              If you leave a comment, the comment and its metadata are retained indefinitely. This
              is so we can recognize and approve any follow-up comments automatically instead of
              holding them in a moderation queue.
            </p>
            <p>
              For users that register on our website (if any), we also store the personal
              information they provide in their user profile. All users can see, edit, or delete
              their personal information at any time (except they cannot change their username).
              Website administrators can also see and edit that information.
            </p>
          </div>
        ),
      },
      {
        title: "What rights you have over your data",
        body: (
          <p>
            If you have an account on this site, or have left comments, you can request to
            receive an exported file of the personal data we hold about you, including any data
            you have provided to us. You can also request that we erase any personal data we
            hold about you. This does not include any data we are obliged to keep for
            administrative, legal, or security purposes.
          </p>
        ),
      },
      {
        title: "Where your data is sent",
        body: (
          <p>Visitor comments may be checked through an automated spam detection service.</p>
        ),
      },
    ],
  },
  hi: {
    title: "गोपनीयता नीति",
    subtitle: "माई जॉब कैंपस आपकी जानकारी की सुरक्षा कैसे करता है",
    sections: [
      {
        title: "हम कौन हैं",
        body: (
          <p>
            हमारी वेबसाइट का पता है:{" "}
            <a
              href="https://myjobcampus.com"
              className="text-primary hover:underline font-semibold"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://myjobcampus.com
            </a>
            .
          </p>
        ),
      },
      {
        title: "टिप्पणियाँ",
        body: (
          <div className="space-y-3">
            <p>
              जब विज़िटर साइट पर टिप्पणियाँ छोड़ते हैं तो हम टिप्पणी फ़ॉर्म में दिखाए गए डेटा को एकत्र करते हैं, और स्पैम का पता लगाने में मदद करने के लिए विज़िटर का आईपी पता और ब्राउज़र उपयोगकर्ता एजेंट स्ट्रिंग भी एकत्र करते हैं।
            </p>
            <p>
              आपकी ईमेल आईडी से बनाई गई एक अनाम स्ट्रिंग (जिसे हैश भी कहा जाता है) ग्रैवतार सेवा को प्रदान की जा सकती है यह देखने के लिए कि क्या आप इसका उपयोग कर रहे हैं। ग्रैवतार सेवा की गोपनीयता नीति यहाँ उपलब्ध है:{" "}
              <a
                href="https://automattic.com/privacy/"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noreferrer noopener"
              >
                https://automattic.com/privacy/
              </a>
              . आपकी टिप्पणी की स्वीकृति के बाद, आपकी प्रोफ़ाइल तस्वीर आपकी टिप्पणी के संदर्भ में जनता को दिखाई देगी।
            </p>
          </div>
        ),
      },
      {
        title: "मीडिया",
        body: (
          <p>
            यदि आप वेबसाइट पर चित्र अपलोड करते हैं, तो आपको एम्बेडेड स्थान डेटा (EXIF GPS) वाले चित्रों को अपलोड करने से बचना चाहिए। वेबसाइट के विज़िटर वेबसाइट पर मौजूद चित्रों से कोई भी स्थान डेटा डाउनलोड और निकाल सकते हैं।
          </p>
        ),
      },
      {
        title: "कुकीज़",
        body: (
          <div className="space-y-3">
            <p>
              यदि आप हमारी साइट पर कोई टिप्पणी छोड़ते हैं तो आप कुकीज़ में अपना नाम, ईमेल पता और वेबसाइट सहेजने का विकल्प चुन सकते हैं। ये आपकी सुविधा के लिए हैं ताकि जब आप कोई अन्य टिप्पणी छोड़ें तो आपको अपना विवरण दोबारा न भरना पड़े। ये कुकीज़ एक वर्ष तक चलेंगी।
            </p>
            <p>
              यदि आप हमारे लॉगिन पृष्ठ पर जाते हैं, तो हम यह निर्धारित करने के लिए एक अस्थायी कुकी सेट करेंगे कि आपका ब्राउज़र कुकीज़ स्वीकार करता है या नहीं। इस कुकी में कोई व्यक्तिगत डेटा नहीं होता है और जब आप अपना ब्राउज़र बंद करते हैं तो इसे हटा दिया जाता है।
            </p>
            <p>
              जब आप लॉग इन करते हैं, तो हम आपकी लॉगिन जानकारी और आपकी स्क्रीन डिस्प्ले प्राथमिकताओं को सहेजने के लिए कई कुकीज़ भी सेट करेंगे। लॉगिन कुकीज़ दो दिनों तक चलती हैं, और स्क्रीन विकल्प कुकीज़ एक वर्ष तक चलती हैं। यदि आप "मुझे याद रखें" चुनते हैं, तो आपका लॉगिन दो सप्ताह तक बना रहेगा। यदि आप अपने खाते से लॉग आउट करते हैं, तो लॉगिन कुकीज़ हटा दी जाएंगी।
            </p>
            <p>
              यदि आप किसी लेख को संपादित या प्रकाशित करते हैं, तो आपके ब्राउज़र में एक अतिरिक्त कुकी सहेजी जाएगी। इस कुकी में कोई व्यक्तिगत डेटा नहीं होता है और यह केवल आपके द्वारा अभी संपादित किए गए लेख की पोस्ट आईडी को इंगित करता है। यह 1 दिन के बाद समाप्त हो जाता है।
            </p>
          </div>
        ),
      },
      {
        title: "अन्य वेबसाइटों से एम्बेडेड सामग्री",
        body: (
          <div className="space-y-3">
            <p>
              इस साइट के लेखों में एम्बेडेड सामग्री (जैसे वीडियो, चित्र, लेख आदि) शामिल हो सकती है। अन्य वेबसाइटों से एम्बेडेड सामग्री ठीक उसी तरह व्यवहार करती है जैसे विज़िटर दूसरी वेबसाइट पर गया हो।
            </p>
            <p>
              ये वेबसाइटें आपके बारे में डेटा एकत्र कर सकती हैं, कुकीज़ का उपयोग कर सकती हैं, अतिरिक्त तृतीय-पक्ष ट्रैकिंग एम्बेड कर सकती हैं, और उस एम्बेडेड सामग्री के साथ आपकी बातचीत की निगरानी कर सकती हैं।
            </p>
          </div>
        ),
      },
      {
        title: "हम आपका डेटा किसके साथ साझा करते हैं",
        body: (
          <p>
            यदि आप पासवर्ड रीसेट करने का अनुरोध करते हैं, तो रीसेट ईमेल में आपका आईपी पता शामिल किया जाएगा।
          </p>
        ),
      },
      {
        title: "हम आपका डेटा कब तक सुरक्षित रखते हैं",
        body: (
          <div className="space-y-3">
            <p>
              यदि आप कोई टिप्पणी छोड़ते हैं, तो टिप्पणी और उसके मेटाडेटा को अनिश्चित काल तक रखा जाता है। ऐसा इसलिए है ताकि हम किसी भी अनुवर्ती टिप्पणी को मॉडरेशन कतार में रखने के बजाय स्वचालित रूप से पहचान सकें और स्वीकृत कर सकें।
            </p>
            <p>
              हमारी वेबसाइट पर पंजीकरण करने वाले उपयोगकर्ताओं (यदि कोई हो) के लिए, हम उनके उपयोगकर्ता प्रोफ़ाइल में उनके द्वारा प्रदान की जाने वाली व्यक्तिगत जानकारी भी संग्रहीत करते हैं। सभी उपयोगकर्ता अपनी व्यक्तिगत जानकारी को किसी भी समय देख, संपादित या हटा सकते हैं (केवल उपयोगकर्ता नाम नहीं बदला जा सकता)।
            </p>
          </div>
        ),
      },
      {
        title: "अपने डेटा पर आपके क्या अधिकार हैं",
        body: (
          <p>
            यदि इस साइट पर आपका कोई खाता है, या आपने टिप्पणियाँ छोड़ी हैं, तो आप हमारे पास मौजूद आपके व्यक्तिगत डेटा की एक निर्यातित फ़ाइल प्राप्त करने का अनुरोध कर सकते हैं। आप यह भी अनुरोध कर सकते हैं कि हम आपके बारे में मौजूद किसी भी व्यक्तिगत डेटा को मिटा दें।
          </p>
        ),
      },
      {
        title: "आपका डेटा कहाँ भेजा जाता है",
        body: (
          <p>विज़िटर की टिप्पणियों को एक स्वचालित स्पैम पहचान सेवा के माध्यम से जांचा जा सकता है।</p>
        ),
      },
    ],
  },
  te: {
    title: "గోప్యతా విధానం",
    subtitle: "माई जॉब कैंपस आपकी जानकारी की सुरक्षा कैसे करता है",
    sections: [
      {
        title: "మేము ఎవరు",
        body: (
          <p>
            మా వెబ్‌సైట్ చిరునామా:{" "}
            <a
              href="https://myjobcampus.com"
              className="text-primary hover:underline font-semibold"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://myjobcampus.com
            </a>
            .
          </p>
        ),
      },
      {
        title: "కామెంట్‌లు",
        body: (
          <div className="space-y-3">
            <p>
              సందర్శకులు సైట్‌లో కామెంట్‌లు చేసినప్పుడు మేము కామెంట్‌ల ఫారమ్‌లో చూపిన డేటాను సేకరిస్తాము, అలాగే స్పామ్‌ను గుర్తించడంలో సహాయపడటానికి సందర్శకుల IP చిరునామా మరియు బ్రౌజర్ యూజర్ ఏజెంట్ స్ట్రింగ్‌ను కూడా సేకరిస్తాము.
            </p>
            <p>
              మీరు గ్రావతార్ సర్వీస్ ఉపయోగిస్తున్నారో లేదో చూడటానికి మీ ఈమెయిల్ నుండి సృష్టించబడిన అనామక స్ట్రింగ్ అందుబాటులో ఉంచబడుతుంది. గ్రావతార్ సర్వీస్ గోప్యతా విధానం ఇక్కడ అందుబాటులో ఉంది:{" "}
              <a
                href="https://automattic.com/privacy/"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noreferrer noopener"
              >
                https://automattic.com/privacy/
              </a>
              . మీ కామెంట్‌ ఆమోదించబడిన తర్వాత, మీ ప్రొఫైల్ చిత్రం పబ్లిక్‌గా కనిపిస్తుంది.
            </p>
          </div>
        ),
      },
      {
        title: "మీడియా",
        body: (
          <p>
            మీరు వెబ్‌సైట్‌కు చిత్రాలను అప్‌లోడ్ చేస్తుంటే, ఎంబెడెడ్ లొకేషన్ డేటా (EXIF GPS) ఉన్న చిత్రాలను అప్‌లోడ్ చేయడం నివారించాలి. సందర్శకులు వెబ్‌సైట్ నుండి చిత్రాలను డౌన్‌లోడ్ చేసి లొకేషన్ డేటాను సేకరించగలరు.
          </p>
        ),
      },
      {
        title: "కుకీలు",
        body: (
          <div className="space-y-3">
            <p>
              మీరు మా సైట్‌లో కామెంట్ రాస్తే, కుకీలలో మీ పేరు, ఈమెయిల్ చిరునామా మరియు వెబ్‌సైట్‌ను సేవ్ చేసుకోవచ్చు. ఇవి మీ సౌకర్యం కోసం, తద్వారా మరో కామెంట్ రాసేటప్పుడు మీ వివరాలను మళ్లీ పూరించాల్సిన అవసరం ఉండదు. ఈ కుకీలు ఒక సంవత్సరం పాటు ఉంటాయి.
            </p>
            <p>
              మీరు మా లాగిన్ పేజీని సందర్శిస్తే, మీ బ్రౌజర్ కుకీలను అంగీకరిస్తుందో లేదో నిర్ణయించడానికి మేము ఒక తాత్కాలిక కుకీని సెట్ చేస్తాము. ఈ కుకీలో ఎటువంటి వ్యక్తిగత డేటా ఉండదు మరియు బ్రౌజర్ మూసివేసినప్పుడు ఇది తొలగించబడుతుంది.
            </p>
            <p>
              మీరు లాగిన్ అయినప్పుడు, మీ లాగిన్ సమాచారాన్ని మరియు స్క్రీన్ ఎంపికలను సేవ్ చేయడానికి కొన్ని కుకీలను సెట్ చేస్తాము. లాగిన్ కుకీలు రెండు రోజులు, స్క్రీన్ ఎంపికల కుకీలు ఒక సంవత్సరం ఉంటాయి. మీరు "నన్ను గుర్తుంచుకో" ఎంచుకుంటే, మీ లాగిన్ రెండు వారాల పాటు ఉంటుంది.
            </p>
            <p>
              మీరు ఒక కథనాన్ని సవరించినా లేదా ప్రచురించినా, మీ బ్రౌజర్‌లో అదనపు కుకీ సేవ్ చేయబడుతుంది. ఈ కుకీలో వ్యక్తిగత డేటా ఉండదు, కేవలం మీరు సవరించిన కథనం యొక్క పోస్ట్ ID ని మాత్రమే సూచిస్తుంది. ఇది 1 రోజు తర్వాత ముగుస్తుంది.
            </p>
          </div>
        ),
      },
      {
        title: "ఇతర వెబ్‌సైట్‌ల నుండి ఎంబెడెడ్ కంటెంట్",
        body: (
          <div className="space-y-3">
            <p>
              ఈ సైట్‌లోని కథనాలలో ఎంబెడెడ్ కంటెంట్ (ఉదా. వీడియోలు, చిత్రాలు, కథనాలు మొదలైనవి) ఉండవచ్చు. ఇతర వెబ్‌సైట్‌ల నుండి ఎంబెడెడ్ కంటెంట్ సందర్శకుడు ఆ వెబ్‌సైట్‌ను నేరుగా సందర్శించినట్లే ప్రవర్తిస్తుంది.
            </p>
            <p>
              ఈ వెబ్‌సైట్‌లు మీ గురించి డేటాను సేకరించవచ్చు, కుకీలను ఉపయోగించవచ్చు మరియు మీ పరస్పర చర్యలను పర్యవేక్షించవచ్చు.
            </p>
          </div>
        ),
      },
      {
        title: "మేము మీ డేటాను ఎవరితో పంచుకుంటాము",
        body: (
          <p>
            మీరు పాస్‌వర్డ్ రీసెట్ కోసం అభ్యర్థిస్తే, రీసెట్ ఈమెయిల్‌లో మీ IP చిరునామా చేర్చబడుతుంది.
          </p>
        ),
      },
      {
        title: "మేము మీ డేటాన్ని ఎంతకాలం నిల్వ ఉంచుతాము",
        body: (
          <div className="space-y-3">
            <p>
              మీరు ఒక కామెంట్ రాస్తే, ఆ కామెంట్ మరియు దాని మెటాడేటా నిరవధికంగా నిల్వ చేయబడతాయి. దీనివల్ల మేము తదుపరి కామెంట్‌లను స్వయంచాలకంగా గుర్తించి ఆమోదించగలము.
            </p>
            <p>
              మా వెబ్‌సైట్‌లో నమోదు చేసుకున్న వినియోగదారుల వ్యక్తిగత సమాచారాన్ని కూడా వారి ప్రొఫైల్‌లో భద్రపరుస్తాము. వినియోగదారులు తమ సమాచారాన్ని ఎప్పుడైనా చూడవచ్చు లేదా సవరించవచ్చు.
            </p>
          </div>
        ),
      },
      {
        title: "మీ డేటాపై మీకు ఉన్న హక్కులు",
        body: (
          <p>
            ఈ సైట్‌లో మీకు ఖాతా ఉంటే, లేదా కామెంట్‌లు చేసి ఉంటే, మా వద్ద ఉన్న మీ వ్యక్తిగత డేటా యొక్క ఎగుమతి చేసిన ఫైల్‌ను స్వీకరించడానికి మీరు అభ్యర్థించవచ్చు. మేము మీ వ్యక్తిగత సమాచారాన్ని తొలగించాలని కూడా అభ్యర్థించవచ్చు.
          </p>
        ),
      },
      {
        title: "మీ డేటా ఎక్కడికి పంపబడుతుంది",
        body: (
          <p>సందర్శకుల కామెంట్‌లు స్పామ్ గుర్తింపు సేవ ద్వారా తనిఖీ చేయబడవచ్చు.</p>
        ),
      },
    ],
  },
  ta: {
    title: "தனியுரிமைக் கொள்கை",
    subtitle: "இணையதளப் பயன்பாடு எங்களின் தனியுரிமைக் கொள்கையின்படியும் நிர்வகிக்கப்படுகிறது",
    sections: [
      {
        title: "நாங்கள் யார்",
        body: (
          <p>
            எங்கள் இணையதள முகவரி:{" "}
            <a
              href="https://myjobcampus.com"
              className="text-primary hover:underline font-semibold"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://myjobcampus.com
            </a>
            .
          </p>
        ),
      },
      {
        title: "கருத்துகள்",
        body: (
          <div className="space-y-3">
            <p>
              பார்வையாளர்கள் தளத்தில் கருத்துகளைப் பதிவு செய்யும் போது, கருத்து படிவத்தில் உள்ள தரவுகளையும், ஸ்பேம்களைக் கண்டறிய பார்வையாளரின் IP முகவரி மற்றும் உலாவி விவரங்களையும் சேகரிக்கிறோம்.
            </p>
            <p>
              உங்கள் மின்னஞ்சலில் இருந்து உருவாக்கப்பட்ட அநாமதேய குறியீடு Gravatar சேவைக்கு வழங்கப்படலாம். அவர்களின் தனியுரிமைக் கொள்கை இங்கே உள்ளது:{" "}
              <a
                href="https://automattic.com/privacy/"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noreferrer noopener"
              >
                https://automattic.com/privacy/
              </a>
              . கருத்து அங்கீகரிக்கப்பட்ட பின், உங்கள் சுயவிவரப் படம் பொதுமக்களுக்குத் தெரியும்.
            </p>
          </div>
        ),
      },
      {
        title: "ஊடகம்",
        body: (
          <p>
            இணையதளத்தில் படங்களை பதிவேற்றினால், இருப்பிடத் தரவு (EXIF GPS) உள்ள படங்களைத் தவிர்க்கவும். பார்வையாளர்கள் அந்த படங்களிலிருந்து இருப்பிடத் தரவை பதிவிறக்க முடியும்.
          </p>
        ),
      },
      {
        title: "குக்கீகள்",
        body: (
          <div className="space-y-3">
            <p>
              கருத்து தெரிவிக்கும் போது பெயர், மின்னஞ்சல் மற்றும் இணையதளத்தை சேமிக்க ஒப்புக்கொள்ளலாம். அடுத்த முறை எளிதாக எழுத இது உதவும். இந்த குக்கீகள் ஒரு வருடத்திற்கு இருக்கும்.
            </p>
            <p>
              உள்நுழைவுப் பக்கத்திற்குச் சென்றால், உலாவி குக்கீகளை ஏற்கிறதா என அறிய தற்காலிக குக்கீ அமைக்கப்படும். இதில் தனிப்பட்ட தரவுகள் எதுவும் இருக்காது.
            </p>
            <p>
              உள்நுழையும்போது, விவரங்களைச் சேமிக்க பல குக்கீகளை அமைப்போம். இவை 2 நாட்கள் இருக்கும், திரை விருப்பங்கள் 1 வருடம் இருக்கும். "என்னை நினைவில் கொள்" என்பதைத் தேர்ந்தெடுத்தால், 2 வாரங்கள் இருக்கும்.
            </p>
            <p>
              கட்டுரையைத் திருத்தினால் அல்லது வெளியிட்டால், கூடுதல் குக்கீ சேமிக்கப்படும். இதில் தனிப்பட்ட தரவு இருக்காது, கட்டுரையின் ஐடி மட்டுமே இருக்கும். 1 நாளில் இது காலாவதியாகும்.
            </p>
          </div>
        ),
      },
      {
        title: "பிற இணையதளங்களின் உட்பொதிக்கப்பட்ட உள்ளடக்கம்",
        body: (
          <div className="space-y-3">
            <p>
              தளத்தில் உள்ள கட்டுரைகளில் பிற தளங்களின் உட்பொதிக்கப்பட்ட உள்ளடக்கங்கள் (வீடியோ, படங்கள்) இருக்கலாம். அவை பிற தளங்களுக்கு நேரடியாகச் செல்வது போல செயல்படும்.
            </p>
            <p>
              அத்தகைய தளங்கள் உங்கள் தரவுகளைச் சேகரிக்கலாம், குக்கீகளைப் பயன்படுத்தலாம் மற்றும் கண்காணிப்பை உட்பொதிக்கலாம்.
            </p>
          </div>
        ),
      },
      {
        title: "உங்கள் தரவை யாருடன் பகிர்ந்து கொள்கிறோம்",
        body: (
          <p>
            கடவுச்சொல்லை மீட்டமைக்கக் கோரினால், மின்னஞ்சலில் உங்கள் IP முகவரி சேர்க்கப்படும்.
          </p>
        ),
      },
      {
        title: "உங்கள் தரவை எவ்வளவு காலம் வைத்திருக்கிறோம்",
        body: (
          <div className="space-y-3">
            <p>
              கருத்து தெரிவித்தால், கருத்து மற்றும் அதன் மெட்டாடேட்டா எப்போதும் சேமிக்கப்படும். இதனால் அடுத்தடுத்த கருத்துகளை எளிதாக அங்கீகரிக்க முடியும்.
            </p>
            <p>
              பதிவுசெய்யும் பயனர்களின் தனிப்பட்ட தகவல்களைச் சுயவிவரத்தில் சேமிக்கிறோம். பயனர்கள் தங்களின் தகவல்களை எப்போது வேண்டுமானாலும் பார்க்கலாம் அல்லது திருத்தலாம்.
            </p>
          </div>
        ),
      },
      {
        title: "உங்கள் தரவின் மீது உங்களுக்கு உள்ள உரிமைகள்",
        body: (
          <p>
            கணக்கு இருந்தால் அல்லது கருத்து தெரிவித்திருந்தால், எங்களிடம் உள்ள உங்கள் தரவுகளின் நகலைக் கோரலாம். மேலும் அவற்றை அழிக்கவும் கோரலாம்.
          </p>
        ),
      },
      {
        title: "உங்கள் தரவு எங்கு அனுப்பப்படுகிறது",
        body: (
          <p>பார்வையாளர்களின் கருத்துகள் தானியங்கி ஸ்பேம் கண்டறிதல் சேவை மூலம் சரிபார்க்கப்படலாம்.</p>
        ),
      },
    ],
  },
  ml: {
    title: "സ്വകാര്യതാ നയം",
    subtitle: "നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ എങ്ങനെ സംരക്ഷിക്കുന്നു",
    sections: [
      {
        title: "ഞങ്ങൾ ആരാണ്",
        body: (
          <p>
            ഞങ്ങളുടെ വെബ്സൈറ്റ് വിലാസം:{" "}
            <a
              href="https://myjobcampus.com"
              className="text-primary hover:underline font-semibold"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://myjobcampus.com
            </a>
            .
          </p>
        ),
      },
      {
        title: "അഭിപ്രായങ്ങൾ",
        body: (
          <div className="space-y-3">
            <p>
              സന്ദർശകർ സൈറ്റിൽ അഭിപ്രായങ്ങൾ രേഖപ്പെടുത്തുമ്പോൾ, ഫോമിലുള്ള വിവരങ്ങളും സ്പാം കണ്ടെത്താൻ സന്ദർശകന്റെ IP വിലാസവും ബ്രൗസർ വിവരങ്ങളും ഞങ്ങൾ ശേഖരിക്കുന്നു.
            </p>
            <p>
              നിങ്ങളുടെ ഇമെയിൽ വിലാസത്തിൽ നിന്നുള്ള ഒരു അജ്ഞാത കോഡ് Gravatar സേവനത്തിന് നൽകിയേക്കാം. അവരുടെ നയം ഇവിടെ ലഭ്യമാണ്:{" "}
              <a
                href="https://automattic.com/privacy/"
                className="text-primary hover:underline font-semibold"
                target="_blank"
                rel="noreferrer noopener"
              >
                https://automattic.com/privacy/
              </a>
              . അഭിപ്രായം അംഗീകരിച്ച ശേഷം പ്രൊഫൈൽ ചിത്രം പൊതുജനങ്ങൾക്ക് കാണാം.
            </p>
          </div>
        ),
      },
      {
        title: "മീഡിയ",
        body: (
          <p>
            വെബ്സൈറ്റിലേക്ക് ചിത്രങ്ങൾ അപ്‌ലോഡ് ചെയ്യുമ്പോൾ ലൊക്കേഷൻ വിവരങ്ങൾ (EXIF GPS) ഉള്ളവ ഒഴിവാക്കുക. സന്ദർശകർക്ക് ചിത്രങ്ങളിൽ നിന്ന് ലൊക്കേഷൻ വിവരങ്ങൾ ഡൗൺലോഡ് ചെയ്യാനാകും.
          </p>
        ),
      },
      {
        title: "കുക്കികൾ",
        body: (
          <div className="space-y-3">
            <p>
              അഭിപ്രായം രേഖപ്പെടുത്തുമ്പോൾ പേരും ഇമെയിലും കുക്കികളിൽ സൂക്ഷിക്കാൻ സമ്മതിക്കാം. അടുത്ത തവണ വിവരങ്ങൾ വീണ്ടും നൽകാതിരിക്കാൻ ഇത് സഹായിക്കും. ഇവ ഒരു വർഷം നിലനിൽക്കും.
            </p>
            <p>
              ലോഗിൻ പേജ് സന്ദർശിക്കുമ്പോൾ ബ്രൗസർ കുക്കികൾ സ്വീകരിക്കുന്നുണ്ടോ എന്നറിയാൻ താൽക്കാലിക കുക്കി നൽകും. ഇതിൽ വ്യക്തിഗത വിവരങ്ങൾ ഉണ്ടാകില്ല.
            </p>
            <p>
              ലോഗിൻ ചെയ്യുമ്പോൾ വിവരങ്ങൾ സൂക്ഷിക്കാൻ കുക്കികൾ നൽകും. ലോഗിൻ കുക്കികൾ 2 ദിവസവും സ്ക്രീൻ കുക്കികൾ 1 വർഷവും നിലനിൽക്കും. "Remember Me" നൽകിയാൽ 2 ആഴ്ച നിലനിൽക്കും.
            </p>
            <p>
              ലേഖനം എഡിറ്റ് ചെയ്യുകയോ പബ്ലിഷ് ചെയ്യുകയോ ചെയ്താൽ ബ്രൗസറിൽ ഒരു അധിക കുക്കി സൂക്ഷിക്കും. വ്യക്തിഗത വിവരങ്ങൾ ഇല്ലാത്ത ഇത് 1 ദിവസത്തിന് ശേഷം ഇല്ലാതാകും.
            </p>
          </div>
        ),
      },
      {
        title: "മറ്റ് വെബ്സൈറ്റുകളിൽ നിന്നുള്ള എംബഡ് ചെയ്ത ഉള്ളടക്കം",
        body: (
          <div className="space-y-3">
            <p>
              ഈ സൈറ്റിലെ ലേഖനങ്ങളിൽ മറ്റ് സൈറ്റുകളിൽ നിന്നുള്ള എംബഡ് ചെയ്ത ഉള്ളടക്കങ്ങൾ (വീഡിയോ, ചിത്രങ്ങൾ) ഉണ്ടായേക്കാം. സന്ദർശകൻ ആ സൈറ്റ് സന്ദർശിക്കുന്നത് പോലെയാണ് ഇത് പ്രവർത്തിക്കുക.
            </p>
            <p>
              ഈ സൈറ്റുകൾ നിങ്ങളുടെ വിവരങ്ങൾ ശേഖരിക്കുകയോ കുക്കികൾ ഉപയോഗിക്കുകയോ ചെയ്തേക്കാം.
            </p>
          </div>
        ),
      },
      {
        title: "നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ ആരുമായി പങ്കിടുന്നു",
        body: (
          <p>
            പാസ്‌വേഡ് റീസെറ്റ് ആവശ്യപ്പെട്ടാൽ IP വിലാസം ഇമെയിലിൽ ഉൾപ്പെടുത്തും.
          </p>
        ),
      },
      {
        title: "നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ എത്രകാലം സൂക്ഷിക്കുന്നു",
        body: (
          <div className="space-y-3">
            <p>
              അഭിപ്രായം രേഖപ്പെടുത്തിയാൽ അഭിപ്രായവും വിവരങ്ങളും എക്കാലവും സൂക്ഷിക്കും. തുടർ അഭിപ്രായങ്ങൾ എളുപ്പത്തിൽ അംഗീകരിക്കാൻ ഇത് സഹായിക്കും.
            </p>
            <p>
              രജിസ്റ്റർ ചെയ്യുന്ന ഉപയോക്താക്കളുടെ വിവരങ്ങൾ പ്രൊഫൈലിൽ സൂക്ഷിക്കും. ഉപയോക്താക്കൾക്ക് വിവരങ്ങൾ കാണാനും എഡിറ്റ് ചെയ്യാനും സാധിക്കും.
            </p>
          </div>
        ),
      },
      {
        title: "നിങ്ങളുടെ വിവരങ്ങളിലുള്ള നിങ്ങളുടെ അവകാശങ്ങൾ",
        body: (
          <p>
            അക്കൗണ്ട് ഉണ്ടെങ്കിലോ അഭിപ്രായം രേഖപ്പെടുത്തിയിട്ടുണ്ടെങ്കിലോ വിവരങ്ങളുടെ പകർപ്പിനായി അപേക്ഷിക്കാം. വിവരങ്ങൾ നീക്കം ചെയ്യാനും ആവശ്യപ്പെടാം.
          </p>
        ),
      },
      {
        title: "നിങ്ങളുടെ വിവരങ്ങൾ എങ്ങോട്ടാണ് അയക്കുന്നത്",
        body: (
          <p>അഭിപ്രായങ്ങൾ സ്പാം കണ്ടെത്തൽ സേവനത്തിലേക്ക് അയച്ച് പരിശോധിച്ചേക്കാം.</p>
        ),
      },
    ],
  },
};

export default function PrivacyPolicy() {
  const { currentLanguage } = useTranslation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const lang = (currentLanguage in privacyContent ? currentLanguage : "en") as keyof typeof privacyContent;
  const content = privacyContent[lang];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Calculate coordinates relative to center (-1 to 1) for parallax shapes
    const relX = (x / rect.width - 0.5) * 2;
    const relY = (y / rect.height - 0.5) * 2;
    setParallaxOffset({ x: relX, y: relY });
  };

  return (
    <SiteLayout>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-accent z-[999] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div
        onMouseMove={handleMouseMove}
        style={
          {
            "--mouse-x": `${mousePos.x}px`,
            "--mouse-y": `${mousePos.y}px`,
          } as React.CSSProperties
        }
        className="relative overflow-hidden bg-background bg-dot-grid py-12 spotlight-container"
      >
        {/* Ambient Glowing Background Orbs */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div
            className="glow-orb bg-amber-100/40 dark:bg-amber-950/10 w-[400px] h-[400px] -top-20 left-10 animate-pulse-glow"
            style={{
              transform: `translate(${parallaxOffset.x * 20}px, ${parallaxOffset.y * 20}px)`,
              transition: "transform 0.8s cubic-bezier(0.1, 0.8, 0.2, 1)",
            }}
          />
          <div
            className="glow-orb bg-[#ebdcd0]/55 dark:bg-[#2e251d]/10 w-[350px] h-[350px] bottom-10 right-10 animate-pulse-glow"
            style={{
              animationDelay: "2s",
              transform: `translate(${parallaxOffset.x * -20}px, ${parallaxOffset.y * -20}px)`,
              transition: "transform 0.8s cubic-bezier(0.1, 0.8, 0.2, 1)",
            }}
          />
          <div
            className="glow-orb bg-accent/10 w-[200px] h-[200px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow"
            style={{
              animationDelay: "1s",
              transform: `translate(${parallaxOffset.x * 10}px, ${parallaxOffset.y * 10}px)`,
              transition: "transform 0.8s cubic-bezier(0.1, 0.8, 0.2, 1)",
            }}
          />
        </div>

        {/* Floating Shapes / Particles with Cursor Proximity Interaction */}
        <div
          className="absolute left-12 top-1/4 text-primary/15 animate-float hidden lg:block"
          style={{
            transform: `translate(${parallaxOffset.x * -25}px, ${parallaxOffset.y * -25}px) rotate(${parallaxOffset.x * 20}deg)`,
            transition: "transform 0.5s cubic-bezier(0.1, 0.8, 0.2, 1)",
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle
              cx="20"
              cy="20"
              r="18"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          </svg>
        </div>

        {/* Header (Aligned directly to layout, matching Contact page) */}
        <section className="pt-[10px] pb-16 text-center animate-fade-in-up">
          <div className="mx-auto max-w-5xl px-4">
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight lg:whitespace-nowrap">
              {content.title}
            </h1>
            <p className="mt-4 text-base font-semibold text-muted-foreground/80">
              {content.subtitle}
            </p>
          </div>
        </section>

        {/* Grid Column Layout */}
        <div className="mx-auto max-w-7xl px-6 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-start">
          {/* Main Content Column (Glass Panel) */}
          <article
            style={
              {
                "--mouse-x": `${mousePos.x}px`,
                "--mouse-y": `${mousePos.y}px`,
              } as React.CSSProperties
            }
            className="rounded-3xl spotlight-card glass-panel p-8 sm:p-10 shadow-lg space-y-8 text-foreground/80 leading-relaxed text-base animate-fade-in-up text-justify"
          >
            {content.sections.map((sec, idx) => (
              <section
                key={idx}
                style={{ animationDelay: `${100 + idx * 50}ms` }}
                className="space-y-3 p-6 rounded-2xl border-l-2 border-transparent hover:border-accent hover:bg-white/40 dark:hover:bg-slate-950/20 hover:shadow-sm transition-all duration-300 animate-fade-in-up"
              >
                <h2 className="font-display text-2xl font-bold text-foreground">
                  {sec.title}
                </h2>
                {sec.body}
              </section>
            ))}
          </article>

          {/* Sidebar Column */}
          <div className="h-fit">
            <Suspense
              fallback={<div className="h-96 w-full bg-[#FAF6F0] rounded-[32px] animate-pulse" />}
            >
              <BlogSidebar />
            </Suspense>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
