import pfp from "./../assets/pfp.jpeg";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { MapPin } from "lucide-react";

const profileData = {
  name: "Thant Pyae Sone Htoo (Andrew)",
  role: "BSc Artificial Intelligence student",
  school: "Northumbria University",
  location: "Newcastle upon Tyne, UK",
  bio: "Building real-world solutions. Not just code.",
  socialLinks: [
    {
      icon: <FaGithub size={20} />,
      href: "https://github.com/Andrew-ft",
      label: "GitHub",
    },
    {
      icon: <IoMail size={20} />,
      href: "https://mail.google.com/mail/?view=cm&to=thantpyaes01@gmail.com",
      label: "Email",
    },
    {
      icon: <FaLinkedin size={20} />,
      href: "https://www.linkedin.com/in/thantpyae/",
      label: "LinkedIn",
    },
  ],
};

export default function ProfileComponent() {
  return (
    <div className="flex flex-col items-start space-y-3 md:sticky md:top-8 md:self-start">
      <img src={pfp} alt="Andrew" className="rounded-full w-40" />
      <h1 className="text-xl font-bold text-left">{profileData.name}</h1>
      <p className="text-sm font-semibold text-left">{profileData.role}</p>
      <p className="text-sm opacity-70 tracking-wide">{profileData.school}</p>
      <p className="text-sm opacity-70 tracking-wide flex items-center gap-2">
        <MapPin size={16} aria-hidden="true" />
        {profileData.location}
      </p>
      <p className="opacity-80 text-sm text-left">{profileData.bio}</p>

      <div className="flex items-center -ml-3">
        {profileData.socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="h-11 w-11 flex items-center justify-center rounded-lg opacity-70 hover:opacity-100 hover:bg-white/10 active:scale-95 transition-[opacity,background-color,transform] duration-150"
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
