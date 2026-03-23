"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Define TypeScript interfaces for better stability
interface ContactItem {
  type: string;
  label: string;
  icon: string;
  link: string;
}

interface SocialItem {
  platform: string;
  icon: string;
  link: string;
}

interface ContactBarData {
  contactItems: ContactItem[];
  socialItems: SocialItem[];
}

const ContactBar = () => {
  const [contactBarData, setContactBarData] = useState<ContactBarData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setContactBarData(data?.contactBar);
      } catch (error) {
        console.error("Error fetching contact bar data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="no-print">
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 md:py-7">
            
            {/* Contact Items (Email, Phone, Web) */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-8 lg:gap-12">
              {contactBarData?.contactItems?.map((item, index) => (
                <Link
                  key={index}
                  href={item.link} // FIXED: Uses the real link (mailto:, tel:, etc.)
                  className="flex items-center gap-2 lg:gap-3 group transition-all"
                >
                  <Image
                    src={getImgPath(item.icon)}
                    alt={item.type}
                    width={22}
                    height={22}
                    className="opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="text-sm md:text-base font-medium text-gray-700 group-hover:text-[#7f1d1d] transition-colors">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center justify-center md:justify-end gap-5">
              {contactBarData?.socialItems?.map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  target="_blank" // Opens social media in a new tab
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform"
                >
                  <Image
                    src={getImgPath(item.icon)}
                    alt={item.platform}
                    width={28}
                    height={28}
                    className="grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100"
                  />
                </Link>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBar;