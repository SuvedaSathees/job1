"use client";

import React from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useState, useEffect, Suspense } from "react";
import { BlogSidebar } from "@/components/site/BlogSidebar";
import { useTranslation } from "@/lib/i18n";

const termsContent: Record<
  string,
  {
    title: string;
    subtitle: string;
    sections: { title: string; body: React.ReactNode }[];
  }
> = {
  en: {
    title: "Terms & Conditions",
    subtitle: "Effective Date: 26th April, 2025.",
    sections: [
      {
        title: "1. Acceptance of Terms",
        body: (
          <p>
            By accessing and using myjobcampus.com ("the Website"), you agree to be bound by
            these Terms &amp; Conditions. If you do not agree with any part of these terms,
            please refrain from using the Website.
          </p>
        ),
      },
      {
        title: "2. Eligibility",
        body: (
          <p>
            Users must be at least 18 years old or the age of majority in their jurisdiction to
            use this Website. By using the Website, you represent and warrant that you meet this
            requirement.
          </p>
        ),
      },
      {
        title: "3. User Accounts",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">Registration:</strong> To access certain
              features, you may need to register and create an account. You agree to provide
              accurate and complete information during registration and to update such
              information to keep it accurate and complete.
            </p>
            <p>
              <strong className="text-foreground">Account Security:</strong> You are responsible
              for maintaining the confidentiality of your account credentials and for all
              activities that occur under your account. Notify us immediately of any
              unauthorized use of your account.
            </p>
          </div>
        ),
      },
      {
        title: "4. Use of the Website",
        body: (
          <div className="space-y-3">
            <p>
              You agree to use the Website only for lawful purposes and in accordance with these
              Terms. You shall not:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>Use the Website in any way that violates applicable laws or regulations.</li>
              <li>
                Engage in any conduct that restricts or inhibits anyone’s use or enjoyment of the
                Website.
              </li>
              <li>
                Introduce any viruses, trojan horses, worms, or other material that is malicious
                or technologically harmful.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: "5. Intellectual Property Rights",
        body: (
          <p>
            All content on the Website, including text, graphics, logos, and software, is the
            property of myjobcampus.com or its content suppliers and is protected by
            intellectual property laws. You may not reproduce, distribute, or create derivative
            works from any content without our express written permission.
          </p>
        ),
      },
      {
        title: "6. Job Listings and Applications",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">Accuracy:</strong> We strive to ensure that
              job listings are accurate and up-to-date but do not guarantee the authenticity or
              accuracy of any job postings.
            </p>
            <p>
              <strong className="text-foreground">Third-Party Links:</strong> The Website may
              contain links to third-party websites. We are not responsible for the content or
              practices of these external sites.
            </p>
          </div>
        ),
      },
      {
        title: "7. Privacy",
        body: (
          <p>
            Your use of the Website is also governed by our{" "}
            <a href="/privacy" className="text-primary hover:underline font-semibold">
              Privacy Policy
            </a>
            , which outlines how we collect, use, and protect your personal information.
          </p>
        ),
      },
      {
        title: "8. Limitation of Liability",
        body: (
          <p>
            To the fullest extent permitted by law, myjobcampus.com shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages resulting from
            your use of or inability to use the Website.
          </p>
        ),
      },
      {
        title: "9. Indemnification",
        body: (
          <p>
            You agree to indemnify and hold harmless myjobcampus.com, its affiliates, and their
            respective officers, directors, employees, and agents from any claims, liabilities,
            damages, losses, or expenses arising out of your use of the Website or violation of
            these Terms.
          </p>
        ),
      },
      {
        title: "10. Modifications to Terms",
        body: (
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective
            immediately upon posting on the Website. Your continued use of the Website after
            changes are posted constitutes your acceptance of the revised Terms.
          </p>
        ),
      },
      {
        title: "11. Governing Law",
        body: (
          <p>
            These Terms shall be governed by and construed in accordance with the laws of India,
            without regard to its conflict of law principles.
          </p>
        ),
      },
      {
        title: "12. Contact Information",
        body: (
          <p>
            For any questions or concerns regarding these Terms, please contact us at{" "}
            <a
              href="mailto:infomyjobcampus@gmail.com"
              className="text-primary hover:underline font-semibold"
            >
              infomyjobcampus@gmail.com
            </a>
            .
          </p>
        ),
      },
    ],
  },
  hi: {
    title: "नियम और शर्तें",
    subtitle: "प्रभावी तिथि: 26 अप्रैल, 2025.",
    sections: [
      {
        title: "1. नियमों की स्वीकृति",
        body: (
          <p>
            myjobcampus.com ("वेबसाइट") पर जाकर और इसका उपयोग करके, आप इन नियमों और शर्तों से बंधे रहने के लिए सहमत होते हैं। यदि आप इन शर्तों के किसी भी हिस्से से सहमत नहीं हैं, तो कृपया वेबसाइट का उपयोग करने से बचें।
          </p>
        ),
      },
      {
        title: "2. पात्रता",
        body: (
          <p>
            इस वेबसाइट का उपयोग करने के लिए उपयोगकर्ताओं की आयु कम से कम 18 वर्ष या उनके अधिकार क्षेत्र में वयस्कता की आयु होनी चाहिए। वेबसाइट का उपयोग करके, आप प्रतिनिधित्व और वारंटी देते हैं कि आप इस आवश्यकता को पूरा करते हैं।
          </p>
        ),
      },
      {
        title: "3. उपयोगकर्ता खाते",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">पंजीकरण:</strong> कुछ सुविधाओं का उपयोग करने के लिए, आपको पंजीकरण करने और एक खाता बनाने की आवश्यकता हो सकती है। आप पंजीकरण के दौरान सटीक और पूर्ण जानकारी प्रदान करने और उसे अद्यतित रखने के लिए सहमत हैं।
            </p>
            <p>
              <strong className="text-foreground">खाता सुरक्षा:</strong> आप अपने खाते के क्रेडेंशियल्स की गोपनीयता बनाए रखने और अपने खाते के तहत होने वाली सभी गतिविधियों के लिए जिम्मेदार हैं। अपने खाते के किसी भी अनधिकृत उपयोग के बारे में हमें तुरंत सूचित करें।
            </p>
          </div>
        ),
      },
      {
        title: "4. वेबसाइट का उपयोग",
        body: (
          <div className="space-y-3">
            <p>
              आप वेबसाइट का उपयोग केवल वैध उद्देश्यों के लिए और इन शर्तों के अनुसार करने के लिए सहमत हैं। आप निम्न नहीं करेंगे:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>वेबसाइट का उपयोग किसी भी ऐसे तरीके से करना जो लागू कानूनों या नियमों का उल्लंघन करता हो।</li>
              <li>किसी भी ऐसे आचरण में शामिल होना जो वेबसाइट के किसी अन्य के उपयोग या आनंद को प्रतिबंधित या बाधित करता हो।</li>
              <li>कोई भी वायरस, ट्रोजन हॉर्स, वर्म्स, या अन्य सामग्री पेश करना जो दुर्भावनापूर्ण या तकनीकी रूप से हानिकारक हो।</li>
            </ul>
          </div>
        ),
      },
      {
        title: "5. बौद्धिक संपदा अधिकार",
        body: (
          <p>
            पाठ, ग्राफिक्स, लोगो और सॉफ्टवेयर सहित वेबसाइट की सभी सामग्री myjobcampus.com या उसके सामग्री आपूर्तिकर्ताओं की संपत्ति है और बौद्धिक संपदा कानूनों द्वारा संरक्षित है। आप हमारी स्पष्ट लिखित अनुमति के बिना किसी भी सामग्री को पुनरुत्पादित, वितरित या उससे व्युत्पन्न कार्य नहीं बना सकते हैं।
          </p>
        ),
      },
      {
        title: "6. नौकरी सूची और आवेदन",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">सटीकता:</strong> हम यह सुनिश्चित करने का प्रयास करते हैं कि नौकरी की सूचियां सटीक और अद्यतित हों, लेकिन किसी भी नौकरी पोस्टिंग की प्रामाणिकता या सटीकता की गारंटी नहीं देते हैं।
            </p>
            <p>
              <strong className="text-foreground">तृतीय-पक्ष लिंक:</strong> वेबसाइट में तृतीय-पक्ष वेबसाइटों के लिंक हो सकते हैं। हम इन बाहरी साइटों की सामग्री या प्रथाओं के लिए जिम्मेदार नहीं हैं।
            </p>
          </div>
        ),
      },
      {
        title: "7. गोपनीयता",
        body: (
          <p>
            वेबसाइट का आपका उपयोग हमारी{" "}
            <a href="/privacy" className="text-primary hover:underline font-semibold">
              गोपनीयता नीति
            </a>{" "}
            द्वारा भी शासित होता है, जो यह बताती है कि हम आपकी व्यक्तिगत जानकारी को कैसे एकत्र, उपयोग और सुरक्षित करते हैं।
          </p>
        ),
      },
      {
        title: "8. दायित्व की सीमा",
        body: (
          <p>
            कानून द्वारा अनुमत पूर्ण सीमा तक, myjobcampus.com वेबसाइट के आपके उपयोग या उपयोग करने में असमर्थता के परिणामस्वरूप होने वाले किसी भी अप्रत्यक्ष, आकस्मिक, विशेष, परिणामी या दंडात्मक नुकसान के लिए उत्तरदायी नहीं होगा।
          </p>
        ),
      },
      {
        title: "9. क्षतिपूर्ति",
        body: (
          <p>
            आप वेबसाइट के उपयोग या इन शर्तों के उल्लंघन से उत्पन्न होने वाले किसी भी दावे, देनदारियों, नुकसान, हानि या खर्चों से myjobcampus.com, उसके सहयोगियों और उनके संबंधित अधिकारियों, निदेशकों, कर्मचारियों और एजेंटों को हानिरहित रखने और क्षतिपूर्ति करने के लिए सहमत हैं।
          </p>
        ),
      },
      {
        title: "10. शर्तों में संशोधन",
        body: (
          <p>
            हम किसी भी समय इन शर्तों को संशोधित करने का अधिकार सुरक्षित रखते हैं। परिवर्तन वेबसाइट पर पोस्ट होने पर तुरंत प्रभावी होंगे। परिवर्तन पोस्ट होने के बाद वेबसाइट का आपका निरंतर उपयोग संशोधित शर्तों की आपकी स्वीकृति माना जाएगा।
          </p>
        ),
      },
      {
        title: "11. शासी कानून",
        body: (
          <p>
            ये शर्तें भारत के कानूनों के अनुसार शासित और समझी जाएंगी, बिना इसके कानून के सिद्धांतों के टकराव के।
          </p>
        ),
      },
      {
        title: "12. संपर्क जानकारी",
        body: (
          <p>
            इन शर्तों के संबंध में किसी भी प्रश्न या चिंता के लिए, कृपया हमसे{" "}
            <a
              href="mailto:infomyjobcampus@gmail.com"
              className="text-primary hover:underline font-semibold"
            >
              infomyjobcampus@gmail.com
            </a>{" "}
            पर संपर्क करें।
          </p>
        ),
      },
    ],
  },
  te: {
    title: "నిబంధనలు & షరతులు",
    subtitle: "ప్రభావీ తేదీ: 26 ఏప్రిల్, 2025.",
    sections: [
      {
        title: "1. నిబంధనల అంగీకారం",
        body: (
          <p>
            myjobcampus.com ("వెబ్‌సైట్")ను సందర్శించడం మరియు ఉపయోగించడం ద్వారా, మీరు ఈ నిబంధనలు & షరతులకు కట్టుబడి ఉండటానికి అంగీకరిస్తున్నారు. ఈ నిబంధనలలోని ఏ భాగానికైనా మీరు అంగీకరించకపోతే, దయచేసి వెబ్‌సైట్‌ను ఉపయోగించవద్దు.
          </p>
        ),
      },
      {
        title: "2. అర్హత",
        body: (
          <p>
            ఈ వెబ్‌సైట్‌ను ఉపయోగించడానికి వినియోగదారులు కనీసం 18 సంవత్సరాల వయస్సు కలిగి ఉండాలి లేదా వారి అధికార పరిధిలో చట్టబద్ధమైన వయస్సు కలిగి ఉండాలి. వెబ్‌సైట్‌ను ఉపయోగించడం ద్వారా, మీరు ఈ అవసరాన్ని పూర్తి చేస్తున్నారని హామీ ఇస్తున్నారు.
          </p>
        ),
      },
      {
        title: "3. వినియోగదారు ఖాతాలు",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">రిజిస్ట్రేషన్:</strong> కొన్ని ఫీచర్లను యాక్సెస్ చేయడానికి, మీరు రిజిస్టర్ అయి ఖాతాను సృష్టించుకోవాల్సి రావచ్చు. రిజిస్ట్రేషన్ సమయంలో ఖచ్చితమైన మరియు పూర్తి సమాచారాన్ని అందించడానికి మరియు ఆ సమాచారాన్ని అప్‌డేట్ చేయడానికి మీరు అంగీకరిస్తున్నారు.
            </p>
            <p>
              <strong className="text-foreground">ఖాతా భద్రత:</strong> మీ ఖాతా ఆధారాల గోప్యతను కాపాడటానికి మరియు మీ ఖాతాలో జరిగే అన్ని కార్యకలాపాలకు మీరే బాధ్యులు. మీ ఖాతా ఏదైనా అనధికారికంగా ఉపయోగించబడితే వెంటనే మాకు తెలియజేయండి.
            </p>
          </div>
        ),
      },
      {
        title: "4. వెబ్‌సైట్ ఉపయోగం",
        body: (
          <div className="space-y-3">
            <p>
              మీరు ఈ వెబ్‌సైట్‌ను చట్టబద్ధమైన ప్రయోజనాల కోసం మరియు ఈ నిబంధనలకు అనుగుణంగా మాత్రమే ఉపయోగించడానికి అంగీకరిస్తున్నారు. మీరు ఈ క్రింది పనులు చేయకూడదు:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>వర్తించే చట్టాలు లేదా నిబంధనలను ఉల్లంఘించే విధంగా వెబ్‌సైట్‌ను ఉపయోగించడం.</li>
              <li>ఇతరులు వెబ్‌సైట్‌ను ఉపయోగించకుండా నిరోధించే లేదా పరిమితం చేసే విధంగా ప్రవర్తించడం.</li>
              <li>వైరస్లు, ట్రోజన్ హార్స్, వార్మ్స్ లేదా హానికరమైన సాంకేతిక పదార్థాలను ప్రవేశపెట్టడం.</li>
            </ul>
          </div>
        ),
      },
      {
        title: "5. మేధో సంపత్తి హక్కులు",
        body: (
          <p>
            టెక్స్ట్, గ్రాఫిక్స్, లోగోలు మరియు సాఫ్ట్‌వేర్‌లతో సహా వెబ్‌సైట్‌లోని మొత్తం కంటెంట్ myjobcampus.com లేదా దాని కంటెంట్ సరఫరాదారుల ఆస్తి మరియు మేధో సంపత్తి చట్టాల ద్వారా రక్షించబడుతుంది. మా రాతపూర్వక అనుమతి లేకుండా మీరు ఏ కంటెంట్‌ను పునరుత్పత్తి చేయకూడదు లేదా పంపిణీ చేయకూడదు.
          </p>
        ),
      },
      {
        title: "6. జాబ్ లిస్టింగ్‌లు మరియు అప్లికేషన్‌లు",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">ఖచ్చితత్వం:</strong> జాబ్ లిస్టింగ్‌లు ఖచ్చితంగా మరియు తాజాగా ఉండేలా చూడటానికి మేము ప్రయత్నిస్తాము, కానీ ఏ జాబ్ పోస్టింగ్‌ల ఖచ్చితత్వాన్ని మేము హామీ ఇవ్వము.
            </p>
            <p>
              <strong className="text-foreground">థర్డ్-పార్టీ లింక్‌లు:</strong> వెబ్‌సైట్‌లో థర్డ్-పార్టీ వెబ్‌సైట్‌ల లింక్‌లు ఉండవచ్చు. ఈ బాహ్య సైట్ల కంటెంట్ లేదా పద్ధతులకు మేము బాధ్యులం కాము.
            </p>
          </div>
        ),
      },
      {
        title: "7. గోప్యత",
        body: (
          <p>
            మీ వెబ్‌సైట్ ఉపయోగం మా{" "}
            <a href="/privacy" className="text-primary hover:underline font-semibold">
              గోప్యతా విధానం
            </a>{" "}
            ద్వారా కూడా నిర్వహించబడుతుంది, ఇది మేము మీ వ్యక్తిగత సమాచారాన్ని ఎలా సేకరిస్తాము, ఉపయోగిస్తాము మరియు రక్షిస్తాము అనే విషయాలను వివరిస్తుంది.
          </p>
        ),
      },
      {
        title: "8. బాధ్యత పరిమితి",
        body: (
          <p>
            చట్టం అనుమతించిన మేరకు, myjobcampus.com వెబ్‌సైట్‌ను ఉపయోగించడం లేదా ఉపయోగించలేకపోవడం వల్ల కలిగే ఏ విధమైన పరోక్ష, యాదృచ్ఛిక, ప్రత్యేక లేదా శిక్షాత్మక నష్టాలకు బాధ్యత వహించదు.
          </p>
        ),
      },
      {
        title: "9. నష్టపరిహారం",
        body: (
          <p>
            మీరు వెబ్‌సైట్‌ను ఉపయోగించడం లేదా ఈ నిబంధనలను ఉల్లంఘించడం వల్ల ఉత్పన్నమయ్యే ఏవైనా క్లెయిమ్‌లు, బాధ్యతలు, నష్టాలు లేదా ఖర్చుల నుండి myjobcampus.com, దాని అనుబంధ సంస్థలు మరియు వారి అధికారులను రక్షించడానికి加热 అంగీకరిస్తున్నారు.
          </p>
        ),
      },
      {
        title: "10. నిబంధనలలో మార్పులు",
        body: (
          <p>
            మేము ఏ సమయంలోనైనా ఈ నిబంధనలను సవరించే హక్కును కలిగి ఉన్నాము. మార్పులు వెబ్‌సైట్‌లో పోస్ట్ చేసిన వెంటనే అమలులోకి వస్తాయి. మార్పుల తర్వాత మీ వెబ్‌సైట్ ఉపయోగం సవరించిన నిబంధనల అంగీకారంగా పరిగణించబడుతుంది.
          </p>
        ),
      },
      {
        title: "11. వర్తించే చట్టం",
        body: (
          <p>
            ఈ నిబంధనలు భారతీయ చట్టాల ప్రకారం నిర్వహించబడతాయి మరియు వివరించబడతాయి.
          </p>
        ),
      },
      {
        title: "12. సంప్రదింపు సమాచారం",
        body: (
          <p>
            ఈ నిబంధనలకు సంబంధించి ఏవైనా ప్రశ్నలు లేదా ఆందోళనలు ఉంటే, దయచేసి మమ్మల్ని{" "}
            <a
              href="mailto:infomyjobcampus@gmail.com"
              className="text-primary hover:underline font-semibold"
            >
              infomyjobcampus@gmail.com
            </a>{" "}
            లో సంప్రదించండి.
          </p>
        ),
      },
    ],
  },
  ta: {
    title: "விதிமுறைகள் & நிபந்தனைகள்",
    subtitle: "செயல்திறன் தேதி: 26 ஏப்ரல், 2025.",
    sections: [
      {
        title: "1. விதிமுறைகளை ஏற்றுக்கொள்வது",
        body: (
          <p>
            myjobcampus.com ("இணையதளம்") என்ற தளத்தை அணுகி பயன்படுத்துவதன் மூலம், இந்த விதிமுறைகள் மற்றும் நிபந்தனைகளுக்கு கட்டுப்பட ஒப்புக்கொள்கிறீர்கள். இந்த விதிமுறைகளில் ஏதேனும் ஒரு பகுதியை நீங்கள் ஏற்கவில்லை என்றால், இணையதளத்தைப் பயன்படுத்துவதைத் தவிர்க்கவும்.
          </p>
        ),
      },
      {
        title: "2. தகுதி",
        body: (
          <p>
            இணையதளத்தைப் பயன்படுத்த பயனர்கள் குறைந்தபட்சம் 18 வயது அல்லது தங்களின் அதிகார வரம்பிற்குட்பட்ட சட்டபூர்வமான வயதை அடைந்திருக்க வேண்டும். இணையதளத்தைப் பயன்படுத்துவதன் மூலம், நீங்கள் இந்தத் தகுதியைப் பெற்றுள்ளீர்கள் என உறுதியளிக்கிறீர்கள்.
          </p>
        ),
      },
      {
        title: "3. பயனர் கணக்குகள்",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">பதிவு செய்தல்:</strong> குறிப்பிட்ட அம்சங்களை அணுக, நீங்கள் பதிவு செய்து கணக்கை உருவாக்க வேண்டியிருக்கலாம். பதிவின் போது துல்லியமான மற்றும் முழுமையான தகவல்களை வழங்க ஒப்புக்கொள்கிறீர்கள்.
            </p>
            <p>
              <strong className="text-foreground">கணக்கு பாதுகாப்பு:</strong> உங்கள் கணக்கு விவரங்களின் இரகசியத்தன்மையைப் பேண நீங்கள் பொறுப்பாவீர்கள். அனுமதியின்றி உங்கள் கணக்கு பயன்படுத்தப்பட்டால் உடனடியாக எங்களுக்குத் தெரிவிக்கவும்.
            </p>
          </div>
        ),
      },
      {
        title: "4. இணையதளப் பயன்பாடு",
        body: (
          <div className="space-y-3">
            <p>
              இணையதளத்தை சட்டபூர்வமான நோக்கங்களுக்காகவும் விதிமுறைகளின்படியும் மட்டுமே பயன்படுத்த ஒப்புக்கொள்கிறீர்கள். நீங்கள் செய்யக்கூடாதவை:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>பொருந்தக்கூடிய சட்டங்கள் அல்லது விதிமுறைகளை மீறும் வகையில் இணையதளத்தைப் பயன்படுத்துதல்.</li>
              <li>மற்றவர்கள் இணையதளத்தைப் பயன்படுத்துவதைத் தடுக்கும் அல்லது பாதிக்கும் வகையில் செயல்படுதல்.</li>
              <li>வைரஸ்கள், டிரோஜன் ஹார்ஸ்கள் போன்ற தீங்கு விளைவிக்கும் தொழில்நுட்பப் பொருட்களைப் பரப்புதல்.</li>
            </ul>
          </div>
        ),
      },
      {
        title: "5. அறிவுசார் சொத்துரிமை",
        body: (
          <p>
            உரை, வரைபடங்கள், லோகோக்கள் உட்பட இணையதளத்தில் உள்ள அனைத்து உள்ளடக்கங்களும் myjobcampus.com அல்லது அதன் வழங்குநர்களின் சொத்து. எங்களின் எழுத்துப்பூர்வ அனுமதியின்றி நீங்கள் உள்ளடக்கங்களை நகலெடுக்கவோ விநியோகிக்கவோ கூடாது.
          </p>
        ),
      },
      {
        title: "6. வேலைவாய்ப்பு விவரங்கள் மற்றும் விண்ணப்பங்கள்",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">துல்லியம்:</strong> வேலைவாய்ப்பு விவரங்கள் துல்லியமாகவும் புதுப்பித்த நிலையிலும் இருப்பதை உறுதிசெய்ய முயல்கிறோம், ஆனால் வேலைவாய்ப்பு விளம்பரங்களின் உண்மைத்தன்மைக்கு நாங்கள் பொறுப்பல்ல.
            </p>
            <p>
              <strong className="text-foreground">மூன்றாம் தரப்பு இணைப்புகள்:</strong> இணையதளத்தில் மூன்றாம் தரப்பு இணைப்புகள் இருக்கலாம். அந்த தளங்களின் உள்ளடக்கங்களுக்கு நாங்கள் பொறுப்பல்ல.
            </p>
          </div>
        ),
      },
      {
        title: "7. தனியுரிமை",
        body: (
          <p>
            இணையதளப் பயன்பாடு எங்களின்{" "}
            <a href="/privacy" className="text-primary hover:underline font-semibold">
              தனியுரிமைக் கொள்கை
            </a>{" "}
            படியும் நிர்வகிக்கப்படுகிறது, இது உங்கள் தரவுகளை எவ்வாறு சேகரித்துப் பாதுகாக்கிறோம் என்பதை விளக்குகிறது.
          </p>
        ),
      },
      {
        title: "8. பொறுப்பு வரம்பு",
        body: (
          <p>
            சட்டத்திற்குட்பட்டு, இணையதளப் பயன்பாடு அல்லது பயன்படுத்த இயலாமையால் ஏற்படும் மறைமுக, தற்செயலான அல்லது தண்டனைக்குரிய சேதங்களுக்கு myjobcampus.com பொறுப்பேற்காது.
          </p>
        ),
      },
      {
        title: "9. இழப்பீடு",
        body: (
          <p>
            இணையதளப் பயன்பாடு அல்லது விதிமுறைகளை மீறுவதால் ஏற்படும் கோரிக்கைகள், இழப்புகள் அல்லது செலவுகளிலிருந்து myjobcampus.com மற்றும் அதன் அதிகாரிகளுக்கு இழப்பீடு வழங்க ஒப்புக்கொள்கிறீர்கள்.
          </p>
        ),
      },
      {
        title: "10. விதிமுறைகளில் மாற்றங்கள்",
        body: (
          <p>
            விதிமுறைகளில் எப்போது வேண்டுமானாலும் மாற்றங்கள் செய்ய எங்களுக்கு உரிமை உள்ளது. மாற்றங்கள் தளத்தில் வெளியிடப்பட்டவுடன் உடனடியாக நடைமுறைக்கு வரும்.
          </p>
        ),
      },
      {
        title: "11. ஆளும் சட்டம்",
        body: (
          <p>
            இந்த விதிமுறைகள் இந்தியச் சட்டங்களின்படி நிர்வகிக்கப்பட்டு விளக்கப்படும்.
          </p>
        ),
      },
      {
        title: "12. தொடர்பு விவரங்கள்",
        body: (
          <p>
            இந்த விதிமுறைகள் குறித்த கேள்விகளுக்கு, எங்களை{" "}
            <a
              href="mailto:infomyjobcampus@gmail.com"
              className="text-primary hover:underline font-semibold"
            >
              infomyjobcampus@gmail.com
            </a>{" "}
            என்ற மின்னஞ்சலில் தொடர்பு கொள்ளவும்.
          </p>
        ),
      },
    ],
  },
  ml: {
    title: "വ്യവസ്ഥകളും നിബന്ധനകളും",
    subtitle: "പ്രാബല്യത്തിൽ വന്ന തീയതി: 26 ഏപ്രിൽ, 2025.",
    sections: [
      {
        title: "1. വ്യവസ്ഥകളുടെ അംഗീകാരം",
        body: (
          <p>
            myjobcampus.com ("വെബ്സൈറ്റ്") സന്ദർശിക്കുന്നതിലൂടെയും ഉപയോഗിക്കുന്നതിലൂടെയും, നിങ്ങൾ ഈ വ്യവസ്ഥകൾക്കും നിബന്ധനകൾക്കും വിധേയരാകാൻ സമ്മതിക്കുന്നു. ഈ വ്യവസ്ഥകളോട് യോജിക്കുന്നില്ലെങ്കിൽ ദയവായി വെബ്സൈറ്റ് ഉപയോഗിക്കരുത്.
          </p>
        ),
      },
      {
        title: "2. യോഗ്യത",
        body: (
          <p>
            ഈ വെബ്സൈറ്റ് ഉപയോഗിക്കാൻ ഉപയോക്താക്കൾക്ക് കുറഞ്ഞത് 18 വയസ്സ് തികഞ്ഞിരിക്കണം. വെബ്സൈറ്റ് ഉപയോഗിക്കുന്നതിലൂടെ, നിങ്ങൾ ഈ യോഗ്യത നേടുന്നു എന്ന് ഉറപ്പുനൽകുന്നു.
          </p>
        ),
      },
      {
        title: "3. ഉപയോക്തൃ അക്കൗണ്ടുകൾ",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">രജിസ്ട്രേഷൻ:</strong> ചില ഫീച്ചറുകൾ ലഭിക്കുന്നതിന് നിങ്ങൾ രജിസ്റ്റർ ചെയ്ത് ഒരു അക്കൗണ്ട് നിർമ്മിക്കേണ്ടതുണ്ട്. രജിസ്ട്രേഷൻ സമയത്ത് കൃത്യമായ വിവരങ്ങൾ നൽകാൻ നിങ്ങൾ ബാധ്യസ്ഥനാണ്.
            </p>
            <p>
              <strong className="text-foreground">അക്കൗണ്ട് സുരക്ഷ:</strong> നിങ്ങളുടെ അക്കൗണ്ട് വിവരങ്ങളുടെ രഹസ്യസ്വഭാവം കാത്തുസൂക്ഷിക്കേണ്ടത് നിങ്ങളുടെ ഉത്തരവാദിത്തമാണ്. അക്കൗണ്ടിൽ എന്തെങ്കിലും അനധികൃത ഇടപെടലുണ്ടായാൽ ഉടൻ ഞങ്ങളെ അറിയിക്കുക.
            </p>
          </div>
        ),
      },
      {
        title: "4. വെബ്സൈറ്റ് ഉപയോഗം",
        body: (
          <div className="space-y-3">
            <p>
              നിയമപരമായ ആവശ്യങ്ങൾക്കായി മാത്രമേ നിങ്ങൾ വെബ്സൈറ്റ് ഉപയോഗിക്കാവൂ. ചുവടെ പറയുന്ന കാര്യങ്ങൾ ചെയ്യാൻ പാടുള്ളതല്ല:
            </p>
            <ul className="list-disc list-inside ml-2 space-y-2">
              <li>ബാധകമായ നിയമങ്ങളോ ചട്ടങ്ങളോ ലംഘിക്കുന്ന രീതിയിൽ വെബ്സൈറ്റ് ഉപയോഗിക്കുക.</li>
              <li>മറ്റുള്ളവരുടെ വെബ്സൈറ്റ് ഉപയോഗം തടസ്സപ്പെടുത്തുന്ന രീതിയിൽ പെരുമാറുക.</li>
              <li>വൈറസുകൾ, ട്രോജൻ ഹോഴ്സ് തുടങ്ങിയ ഹാനികരമായ സാങ്കേതിക വസ്തുക്കൾ വെബ്സൈറ്റിൽ ഉൾപ്പെടുത്തുക.</li>
            </ul>
          </div>
        ),
      },
      {
        title: "5. ബൗദ്ധിക സ്വത്തവകാശം",
        body: (
          <p>
            വെബ്സൈറ്റിലെ ടെക്സ്റ്റ്, ഗ്രാഫിക്സ്, ലോഗോ തുടങ്ങിയ എല്ലാ ഉള്ളടക്കങ്ങളും myjobcampus.com അല്ലെങ്കിൽ അതിന്റെ ഉള്ളടക്ക ദാതാക്കളുടെ സ്വത്താണ്. രേഖാമൂലമുള്ള അനുമതിയില്ലാതെ ഉള്ളടക്കങ്ങൾ പകർത്താൻ പാടുള്ളതല്ല.
          </p>
        ),
      },
      {
        title: "6. തൊഴിൽ ലിസ്റ്റിംഗുകളും അപേക്ഷകളും",
        body: (
          <div className="space-y-3">
            <p>
              <strong className="text-foreground">കൃത്യത:</strong> തൊഴിൽ വിവരങ്ങൾ കൃത്യവും പുതുക്കിയതുമാണെന്ന് ഉറപ്പാക്കാൻ ഞങ്ങൾ ശ്രമിക്കുന്നു, എന്നാൽ ഇവയുടെ ആധികാരികതയിൽ ഞങ്ങൾ പൂർണ്ണ ഉത്തരവാദിത്തം ഏൽക്കുന്നില്ല.
            </p>
            <p>
              <strong className="text-foreground">തേർഡ് പാർട്ടി ലിങ്കുകൾ:</strong> വെബ്സൈറ്റിൽ മൂന്നാം കക്ഷി ലിങ്കുകൾ ഉണ്ടായേക്കാം. ആ സൈറ്റുകളിലെ ഉള്ളടക്കങ്ങൾക്ക് ഞങ്ങൾ ഉത്തരവാദികളല്ല.
            </p>
          </div>
        ),
      },
      {
        title: "7. സ്വകാര്യത",
        body: (
          <p>
            നിങ്ങളുടെ വെബ്സൈറ്റ് ഉപയോഗം ഞങ്ങളുടെ{" "}
            <a href="/privacy" className="text-primary hover:underline font-semibold">
              സ്വകാര്യതാ നയത്തിനും
            </a>{" "}
            വിധേയമാണ്, അത് നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ ഞങ്ങൾ എങ്ങനെ ശേഖരിക്കുന്നുവെന്നും സംരക്ഷിക്കുന്നുവെന്നും വ്യക്തമാക്കുന്നു.
          </p>
        ),
      },
      {
        title: "8. ബാധ്യതയുടെ പരിധി",
        body: (
          <p>
            നിയമപരമായ അനുവദിച്ചിട്ടുള്ള പരിധിയിൽ, വെബ്സൈറ്റ് ഉപയോഗം മൂലമുണ്ടാകുന്ന യാതൊരുവിധ നഷ്ടങ്ങൾക്കും myjobcampus.com ഉത്തരവാദിയായിരിക്കില്ല.
          </p>
        ),
      },
      {
        title: "9. നഷ്ടപരിഹാരം",
        body: (
          <p>
            വെബ്സൈറ്റ് ഉപയോഗം വഴിയോ നിബന്ധനകളുടെ ലംഘനം വഴിയോ ഉണ്ടാകുന്ന ക്ലെയ്മുകൾ, ബാധ്യതകൾ, നഷ്ടങ്ങൾ എന്നിവയിൽ നിന്നും myjobcampus.com-നെ സംരക്ഷിക്കാൻ നിങ്ങൾ സമ്മതിക്കുന്നു.
          </p>
        ),
      },
      {
        title: "10. നിബന്ധനകളിലെ മാറ്റങ്ങൾ",
        body: (
          <p>
            ഏതുസമയത്തും ഈ വ്യവസ്ഥകൾ ഭേദഗതി ചെയ്യാൻ ഞങ്ങൾക്ക് അധികാരമുണ്ട്. മാറ്റങ്ങൾ സൈറ്റിൽ പ്രസിദ്ധീകരിക്കുന്ന ഉടൻ പ്രാബല്യത്തിൽ വരും.
          </p>
        ),
      },
      {
        title: "11. ബാധകമായ നിയമം",
        body: (
          <p>
            ഈ നിബന്ധനകൾ ഇന്ത്യൻ നിയമങ്ങൾക്ക് വിധേയമായിരിക്കും.
          </p>
        ),
      },
      {
        title: "12. ബന്ധപ്പെടേണ്ട വിലാസം",
        body: (
          <p>
            നിബന്ധനകളെക്കുറിച്ചുള്ള സംശയങ്ങൾക്ക്, ഞങ്ങളെ{" "}
            <a
              href="mailto:infomyjobcampus@gmail.com"
              className="text-primary hover:underline font-semibold"
            >
              infomyjobcampus@gmail.com
            </a>{" "}
            എന്ന ഇമെയിലിൽ ബന്ധപ്പെടുക.
          </p>
        ),
      },
    ],
  },
};

export default function Terms() {
  const { currentLanguage } = useTranslation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const lang = (currentLanguage in termsContent ? currentLanguage : "en") as keyof typeof termsContent;
  const content = termsContent[lang];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) setScrollProgress((window.scrollY / totalHeight) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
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

        {/* Header */}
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

        {/* Grid Layout */}
        <div className="mx-auto max-w-7xl px-6 pb-24 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-start">
          {/* Main Content Column */}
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
                <h2 className="font-display text-xl font-bold text-foreground">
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
