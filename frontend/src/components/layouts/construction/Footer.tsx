"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { WeatherDisplay } from "@/components/weather-display";
import { useWeather } from "@/hooks/useWeather";
import { getContactUsData, getLatestNewsData } from "@/service/cms.service";
import { ContactUsData, LatestNewsItem } from "@/types/cms.types";
import { getImageUrl } from "@/lib/utils";
import LogoSVG from "@/assets/contruction_logo.svg";
const Footer = () => {
  const { data: weatherData, isLoading, error } = useWeather();
  const [contactData, setContactData] = useState<ContactUsData | null>(null);
  const [latestNews, setLatestNews] = useState<LatestNewsItem[]>([]);

  // const quickLinks = [
  //   { title: "Training", href: "/training" },
  //   { title: "Our People", href: "/training/about-us" },
  //   { title: "Gallery", href: "/training/gallery" },
  // ];

  // const supportLinks = [
  //   { title: "Terms & Conditions", href: "/training/terms-condition" },
  //   { title: "Privacy Policy", href: "/training/privacy-policy" },
  //   { title: "FAQs", href: "/training/faqs" },
  // ];

  const socialMediaLinks = [
    { title: "Facebook", href: contactData?.facebook || "" },
    { title: "Instagram", href: contactData?.instagram || "" },
    { title: "Youtube", href: contactData?.youtube || "" },
    { title: "Twitter", href: contactData?.twitter || "" },
    { title: "Linkedin", href: contactData?.linkedin || "" },
    { title: "Tiktok", href: contactData?.tiktok || "" },
  ];

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const data = await getContactUsData();
        const news = await getLatestNewsData();
        setLatestNews(news);
        setContactData(data);
      } catch (error) {
        console.error("Failed to fetch contact data:", error);
      }
    };

    fetchContactData();
  }, []);

  return (
    <footer className="bg-black text-white pt-8 md:pt-16 pb-4">
      <div className="section-width flex flex-col gap-6 md:gap-4 px-4 xl:px-0">
        <div className="flex flex-col md:flex-row border-b-[0.5px] border-black-20 pb-6 md:pb-10 w-full justify-between md:gap-10 xl:gap-0">
          <div className="flex-1 max-w-2xl justify-center items-center mb-6 md:mb-0">
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight md:leading-15">
              Your Dream Project Awaits Get Started Today!
            </h2>
          </div>
          <div className="w-full md:max-w-xs lg:w-auto">
            {isLoading ? (
              <div>Loading...</div>
            ) : error ? (
              <div>Error loading weather data</div>
            ) : weatherData ? (
              <WeatherDisplay weatherData={weatherData} />
            ) : (
              <div>No weather data available</div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 pt-5">
          {/* Company Info */}
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex flex-col justify-center items-start md:items-center w-20 h-20 rounded-full ">
                <Image
                  src={LogoSVG}
                  alt="Asia Ventures"
                  width={100}
                  height={100}
                  className="w-20 h-20"
                />
              </div>
              <p className="text-lg font-bold leading-snug">
                We're Solutions for all construction
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold md:mb-4">Address</h3>
              <p className="text-white font-medium">
                {contactData?.location ||
                  "3891 Ranch view Richardson, California 62639"}
              </p>
              <Link
                href={`tel:${contactData?.phone1 || "+85236124644"}`}
                className="text-secondary mt-2 block"
              >
                {contactData?.phone1 || "+852 (3612) 4644"}
              </Link>
              <Link
                href={`mailto:${contactData?.email1 || "info@avhrl.com"}`}
                className="text-secondary mt-1 block"
              >
                {contactData?.email1 || "info@avhrl.com"}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-2 col-span-1 sm:col-span-1 lg:col-span-2 gap-8 md:gap-4">
            {/* Quick Links */}
            {/* <div className="mt-4 md:mt-0">
              <h3 className="text-xl md:text-2xl font-bold mb-3">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-4">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} className="text-white font-medium">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div> */}

            {/* <div className="mt-4 md:mt-0">
              <h3 className="text-xl md:text-2xl font-bold mb-3">Support</h3>
              <ul className="flex flex-col gap-4">
                {supportLinks.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href} className="text-white font-medium">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div> */}
          </div>

          {/* Latest News */}
          <div className="mt-4 lg:mt-0">
            <h3 className="text-xl md:text-2xl font-bold mb-3">Latest News</h3>
            <div className="flex flex-col gap-4">
              {latestNews &&
                latestNews.length > 0 &&
                latestNews.map((news, index) => (
                  <Link
                    key={index}
                    href={`/training/latest-news/${news.slug}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-20 h-16 relative overflow-hidden rounded-lg">
                      {news.image && (
                        <Image
                          src={getImageUrl(news.image) as string}
                          alt={news.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>

                    <p className="text-white font-medium text-sm flex-1">
                      {news.title}
                    </p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 font-medium pt-6">
          <p className="text-sm md:text-base text-center md:text-left">
            Copyright 2025 – All Rights Reserved By Asia Venture
          </p>
          <div className="flex flex-row gap-4 justify-center md:justify-start">
            {socialMediaLinks.map(
              (link, index) =>
                link.href && (
                  <Link
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium text-sm md:text-base"
                  >
                    {link.title}
                  </Link>
                )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
