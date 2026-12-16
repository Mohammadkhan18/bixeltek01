import { HiOutlineHeart } from "react-icons/hi";
import { HiOutlineHome } from "react-icons/hi2";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { TbDeviceLaptop, TbDots } from "react-icons/tb";
import type { NavColumn, FooterBarData } from "./types";

export const industriesColumns: NavColumn[] = [
  {
    id: "healthcare",
    title: "Healthcare & Medical",
    icon: <HiOutlineHeart size={20} />,
    items: [
      { name: "Dental Clinics", link: "/industries/dental-marketing-agency", badge: "Popular" },
      { name: "Medical Clinics", link: "#" },
      { name: "Aesthetic Clinics", link: "#" },
      { name: "Physiotherapy", link: "#" },
      { name: "Pharma & Healthcare", link: "#" },
    ],
  },
  {
    id: "home-local",
    title: "Home & Local Services",
    icon: <HiOutlineHome size={20} />,
    items: [
      { name: "Roofing", link: "#" },
      { name: "Cleaning", link: "#" },
      { name: "HVAC", link: "#" },
      { name: "Plumbing", link: "#" },
      { name: "Landscaping", link: "#" },
    ],
  },
  {
    id: "business-professional",
    title: "Business & Professional",
    icon: <MdOutlineBusinessCenter size={20} />,
    items: [
      { name: "Real Estate", link: "#" },
      { name: "Construction", link: "#" },
      { name: "Consulting", link: "#" },
      { name: "Accounting", link: "#" },
      { name: "Legal", link: "#" },
    ],
  },
  {
    id: "ecommerce-d2c",
    title: "Ecommerce & D2C",
    icon: <AiOutlineShoppingCart size={20} />,
    items: [
      { name: "Retail", link: "#" },
      { name: "Education", link: "#" },
      { name: "Fashion & Apparel", link: "#" },
      { name: "Food & Beverage", link: "#" },
    ],
  },
  {
    id: "tech-industrial",
    title: "Technology & Industrial",
    icon: <TbDeviceLaptop size={20} />,
    items: [
      { name: "Technology & SaaS", link: "#" },
      { name: "Manufacturing", link: "#" },
      { name: "Oil, Gas & Energy", link: "#" },
      { name: "Automotive", link: "#" },
      { name: "Telecom", link: "#" },
    ],
  },
  {
    id: "other",
    title: "Other",
    icon: <TbDots size={20} />,
    items: [
      { name: "Hospitality", link: "#" },
      { name: "Travel & Tourism", link: "#" },
      { name: "Entertainment", link: "#" },
      { name: "Non-profit", link: "#" },
      { name: "Government", link: "#" },
    ],
  },
];

export const industriesFooter: FooterBarData = {
  icon: <MdOutlineBusinessCenter size={20} />,
  title: "Need help finding the right solution for your industry?",
  desc: "Talk to our team and get a customized digital strategy.",
  ctaLabel: "Talk to Us",
  ctaAction: "booking",
  viewAllLabel: "View All Industries",
  viewAllLink: "/industries",
};