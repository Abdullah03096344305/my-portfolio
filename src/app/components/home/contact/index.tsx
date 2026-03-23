"use client";
import { getDataPath, getImgPath } from "@/utils/image";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Define the structure of your JSON data
interface ContactData {
  socialLinks: { title: string; href: string }[];
  contactInfo: { type: string; label: string; link: string }[];
}

const Contact = () => {
  // Set the initial state with the Interface
  const [contactData, setContactData] = useState<ContactData | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        // Accessing the specific key from your JSON
        setContactData(data?.contactLinks);
      } catch (error) {
        console.error("Error fetching contact data:", error);
      }
    };
    fetchData();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      number: "",
      email: "",
      message: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("https://formsubmit.co/ajax/abdullahawan.dev@gmail.com", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        resetForm();
        setTimeout(() => setSubmitted(false), 5000); // Hide success message after 5s
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <section className="no-print bg-white">
      <div className="container mx-auto px-4">
        <div className="pt-16 md:pt-32 pb-20">
          <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
            <h2 className="text-4xl font-bold text-black">Contact Me</h2>
            <p className="text-xl text-[#7f1d1d] font-bold">( 05 )</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-sm font-semibold mb-2 uppercase tracking-wider">Name *</label>
                    <input required className="border-b border-gray-300 py-2 outline-none focus:border-[#7f1d1d] transition-colors" id="name" name="name" value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="flex flex-col">
                    <label htmlFor="number" className="text-sm font-semibold mb-2 uppercase tracking-wider">Phone *</label>
                    <input required className="border-b border-gray-300 py-2 outline-none focus:border-[#7f1d1d] transition-colors" id="number" type="tel" name="number" value={formData.number} onChange={handleChange} />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-sm font-semibold mb-2 uppercase tracking-wider">Email *</label>
                  <input required className="border-b border-gray-300 py-2 outline-none focus:border-[#7f1d1d] transition-colors" id="email" type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-sm font-semibold mb-2 uppercase tracking-wider">Message *</label>
                  <textarea required className="border-b border-gray-300 py-2 outline-none focus:border-[#7f1d1d] transition-colors resize-none" name="message" id="message" value={formData.message} onChange={handleChange} rows={2} />
                </div>

                {submitted && (
                  <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <Image src={getImgPath("/images/icon/success-icon.svg")} alt="success" width={24} height={24} />
                    <p className="text-green-700 text-sm font-medium">Message sent successfully! I will reach out soon.</p>
                  </div>
                )}

                <button type="submit" className="relative overflow-hidden cursor-pointer w-fit py-4 px-10 border border-[#7f1d1d] rounded-full group transition-all duration-300 hover:bg-[#7f1d1d]">
                  <span className="relative z-10 text-lg font-bold text-[#7f1d1d] group-hover:text-white transition-colors duration-300">
                    Send Now
                  </span>
                </button>
              </div>
            </form>

            <div className="flex flex-col items-start md:items-end gap-12 pt-4">
              {/* Actual Links from JSON */}
              <div className="flex flex-col items-start md:items-end gap-4">
                {contactData?.socialLinks?.map((item, index) => (
                  <Link key={index} href={item.href} target="_blank" className="text-lg font-medium text-gray-500 hover:text-[#7f1d1d] transition-colors">
                    {item.title}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col items-start md:items-end gap-8">
                {contactData?.contactInfo?.map((item, index) => (
                  <Link key={index} href={item.link} className="text-xl text-black font-semibold border-b-2 border-black pb-1 hover:text-[#7f1d1d] hover:border-[#7f1d1d] transition-all">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;