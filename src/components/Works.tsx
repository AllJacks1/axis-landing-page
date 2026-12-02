import React from "react";
import { useAudit } from "./auditContext";
import "../styles/Works.css";

const BASE = "https://gasrncdfxphcxiwjevzl.supabase.co/storage/v1/object/public/works/";

const files = [
  "Bangsilog.jpg", "Caesar.jpg", "Chill_Nights.jpg", "Chopsuey.jpg", "Chopsuey_1.jpg",
  "Coffee_&_Muffin.jpg", "Coffee_Break.jpg", "Curry.jpg", "drink.jpg", "Game_Night.jpg",
  "Great_Nights.jpg", "iPlay_15.jpg", "iStudy.jpg", "iStudy_Goals.jpg", "iStudy_Pass.jpg",
  "iWork.jpg", "July_first.jpg", "June_iStudy.jpg", "Matchaaa.jpg", "Pasta_1.jpg",
  "Pasta_2.jpg", "Pasta_3.jpg", "Pasta_4.jpg", "Pork_Adobo.jpg", "Pork_Tonkatsu.jpg",
  "Productivity_hub.jpg", "Remote_work.jpg", "Salad_10.png", "Study_Buddy_(May11).jpg",
  "Study_Session.jpg", "Study_Smarter.jpg", "Teriyaki.jpg", "Tonkatsu.jpg", "Veggie_Bowl.jpg",
  "Whisky.jpg", "yty.jpg",
];

/* Title from the file name: "Coffee_&_Muffin.jpg" → "Coffee & Muffin" */
const titleOf = (file: string) => {
  const t = file
    .replace(/\.[a-z]+$/i, "")
    .replace(/\(.*?\)/g, "")
    .replace(/_\d+$/, "")
    .replace(/_/g, " ")
    .trim();
  return t.length > 3 ? t.charAt(0).toUpperCase() + t.slice(1) : "Social post";
};

const items = files.map((f, i) => ({
  src: BASE + encodeURIComponent(f),
  title: titleOf(f),
  plate: `Pl. ${String(i + 1).padStart(2, "0")}`,
}));

const Works: React.FC = () => {
  const openAudit = useAudit();

  return (
    <div className="works">
      <header className="works__head page">
        <h1 className="works__title">Works</h1>
        <p className="works__sub">
          Social content and campaign visuals made by Axis Marketing Solutions.
        </p>
      </header>

      <ul className="works__sheet page">
        {items.map((item) => (
          <li key={item.plate} className="plate">
            <figure>
              <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
              <figcaption>
                <span className="serial">{item.plate}</span>
                <span>{item.title}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <section className="works__close page">
        <h2>Want work like this for your brand?</h2>
        <button className="btn btn--ink" onClick={() => openAudit()}>
          Book Free Audit
        </button>
      </section>
    </div>
  );
};

export default Works;
