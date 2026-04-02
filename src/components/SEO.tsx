import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO() {
  return (
    <Helmet>
      <title>Empire Dental Clinic | Best Dental Clinic in Indore | Root Canal & Implants</title>
      <meta name="description" content="Empire Dental Clinic is the best dental clinic in Indore. We offer root canal treatment, teeth cleaning, implants, and braces with modern equipment and expert care." />
      <meta name="keywords" content="Best dental clinic in Indore, Root canal treatment Indore, Teeth cleaning Indore, Dental implants Indore, Braces Indore, Dentist in Indore" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://empire-dental-clinic.com/" />
      <meta property="og:title" content="Empire Dental Clinic | Advanced Dental Care in Indore" />
      <meta property="og:description" content="Trusted dental clinic in Indore with modern equipment and expert care. Book your appointment today!" />
      <meta property="og:image" content="https://images.unsplash.com/photo-1629909608135-ca29e0c1e2b0?q=80&w=2047" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="Empire Dental Clinic | Advanced Dental Care in Indore" />
      <meta property="twitter:description" content="Trusted dental clinic in Indore with modern equipment and expert care." />
      
      {/* Schema.org for Local Business */}
      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "Dentist",
            "name": "Empire Dental Clinic",
            "image": "https://images.unsplash.com/photo-1629909608135-ca29e0c1e2b0?q=80&w=2047",
            "@id": "",
            "url": "https://empire-dental-clinic.com/",
            "telephone": "097551 12220",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Mahakal Chouraha, 131-M, Khatiwala Tank",
              "addressLocality": "Indore",
              "postalCode": "452014",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 22.6996949,
              "longitude": 75.8390049
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "10:00",
                "closes": "13:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "16:00",
                "closes": "21:15"
              }
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "89"
            }
          }
        `}
      </script>
    </Helmet>
  );
}
