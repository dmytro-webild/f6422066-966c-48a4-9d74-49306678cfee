import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Grand Royale"
          script="Sanctuary"
          labelLeft="City sanctuary"
          labelRight="Refined luxury"
          marquee={[
            "Quiet suites",
            "Deep soak tubs",
            "Personal service"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/serene-bedroom-oasis-with-waterfall-view_23-2152008210.jpg"
          imageAlt="bedroom with view of waterfall"
          cta={{
            text: "Explore suites",
            href: "#services"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Restored Heritage"
          label="Built in 1912 and restored for calm stays"
          placeTitle="Modern Calm"
          description="Our dedicated team takes care of every detail so you can step off the street and into total rest."
          note="Restored history and modern luxury"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-beautiful-sauna-room-design-with-wall-tiles-wooden-bench_181624-27669.jpg?_wi=1",
              imageAlt: "wooden sauna room interior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-25-years-old-black-elegant-dress-has-cute-appearance-lady-is-sitting-chic-couch-drinking-champagne-from-her-glass_197531-8624.jpg",
              imageAlt: "woman of 25 years old, in black elegant dress has cute appearance. Lady is sitting in chic couch and drinking champagne from her glass"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Thermal spa",
              description: "Saltwater steam rooms and custom massage treatments open early.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-design-small-indoor-pool_181624-21669.jpg",
              imageAlt: "indoor spa pool with blue lighting"
            },
            {
              title: "Gourmet dining",
              description: "Seasonal tasting menus and fine wines served until late midnight.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-dining-table-with-cutlery_23-2150312255.jpg?_wi=1",
              imageAlt: "elegant dining table setting"
            },
            {
              title: "Rooftop pool",
              description: "Heated infinity pool overlooking the city skyline year round.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-hotel-resort-nearly-sea_74190-13362.jpg",
              imageAlt: "woman relaxing in city view pool"
            },
            {
              title: "Cocktail lounge",
              description: "Craft cocktails and vintage spirits in an intimate evening setting.",
              imageSrc: "https://img.b2bpic.net/free-photo/crystal-clean-wine-glassware-barmen-s-table-is-waiting-customers_613910-17336.jpg",
              imageAlt: "bar counter with empty wine glasses"
            },
            {
              title: "Private sauna",
              description: "Cedar stone saunas designed for deep restorative relaxation.",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-beautiful-sauna-room-design-with-wall-tiles-wooden-bench_181624-27669.jpg?_wi=2",
              imageAlt: "wooden sauna room interior"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-woman-spa_23-2148000374.jpg"
          imageAlt="Silhouette of woman in spa"
          cta={{
            text: "Explore rooms",
            href: "#pricing"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Thoughtful details"
          script="details"
          items={[
            {
              name: "Butler Service",
              price: "Included",
              period: "per suite",
              description: "Unpacking, shoe shine, and pressings handled on demand by dedicated staff.",
              specs: [
                {
                  label: "Availability",
                  value: "24 hours daily"
                },
                {
                  label: "Service",
                  value: "On demand"
                },
                {
                  label: "Inclusions",
                  value: "Garment care"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/spa-towels-before-body-wrap-calm-studio-mood_169016-69471.jpg",
              imageAlt: "folded spa towels in treatment room",
              cta: {
                text: "Inquire with us",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Wellness Access",
              price: "Included",
              period: "per guest",
              description: "Technogym cardio units, free weights, and private yoga space available daily.",
              specs: [
                {
                  label: "Availability",
                  value: "24 hours daily"
                },
                {
                  label: "Equipment",
                  value: "Technogym"
                },
                {
                  label: "Space",
                  value: "Private studio"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-dining-table-with-cutlery_23-2150312255.jpg?_wi=2",
              imageAlt: "elegant dining table setting",
              cta: {
                text: "Explore spa",
                href: "#services"
              }
            },
            {
              name: "Valet Parking",
              price: "Included",
              period: "per stay",
              description: "Secure underground parking with vehicle washing options and instant retrieval.",
              specs: [
                {
                  label: "Parking",
                  value: "Covered lot"
                },
                {
                  label: "Security",
                  value: "24/7 monitored"
                },
                {
                  label: "Service",
                  value: "Valet wash"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-valet-doing-his-job_23-2150274601.jpg",
              imageAlt: "Medium shot valet doing his job",
              cta: {
                text: "View details",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The spa treatments and evening dining were exceptional. Truly an incredible city sanctuary.",
              name: "Katie Hayes",
              role: "Suite Guest"
            },
            {
              quote: "Unmatched personal service from arrival to checkout. The peaceful courtyard was remarkable.",
              name: "Ethan Price",
              role: "Weekend Guest"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/stunning-blonde-caucasian-girl-laughing-while-drinking-wine-summer-day-photo-adorable-female-model-striped-dress-posing-cozy-cafe_197531-9590.jpg"
          imageAlt="Stunning blonde caucasian girl laughing while drinking wine in summer day. Photo of adorable female model in striped dress posing in cozy cafe."
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before You Arrive"
          script="Arrival Details"
          items={[
            {
              title: "WHAT IS THE CHECK-IN TIME?",
              description: "Standard check-in begins at 3:00 PM. Early arrival may be requested upon booking and is subject to suite availability."
            },
            {
              title: "IS BREAKFAST INCLUDED?",
              description: "Yes, our daily gourmet breakfast buffet is served in the main dining room and included in all room rates."
            },
            {
              title: "DO YOU OFFER PARKING?",
              description: "Yes, complimentary valet parking and secure underground facilities are provided for all hotel guests."
            },
            {
              title: "ARE PETS ALLOWED?",
              description: "We welcome small pets under 15 lbs with prior arrangement and dedicated room amenities."
            }
          ]}
          cta={{
            text: "Contact Concierge",
            href: "#contact-plum-form"
          }}
          ariaLabel="Arrival FAQ section"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Reserve Your Stay"
          script="Concierge"
          options={[
            "Suite Reservation",
            "Private Dining",
            "Spa & Wellness",
            "Event Hosting"
          ]}
          submitText="Send Inquiry"
          labels={{
            name: "Full Name",
            email: "Email Address",
            enquiry: "Inquiry Type",
            message: "Special Requests",
            sending: "Sending...",
            sent: "Sent",
            thanks: "Thank you. Our concierge will contact you shortly."
          }}
        />
      </div>
    </>
  );
}
