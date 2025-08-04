import { JSX } from "react";
import Icon_1 from "../../../assets/icon_1.svg?react";
import Icon_2 from "../../../assets/icon_2.svg?react";
import Icon_3 from "../../../assets/icon_3.svg?react";
import Icon_4 from "../../../assets/icon_4.svg?react";
import Icon_5 from "../../../assets/icon_5.svg?react";
import Icon_6 from "../../../assets/icon_6.svg?react";
import StarIcon from "../../../assets/Vector.svg?react";

interface TimelineItem {
  year: number;
  title: string;
  description: string;
  position: "left" | "right";
  icon: JSX.Element;
}

const timelineData: TimelineItem[] = [
  {
    year: 2011,
    title: "Foundation of SunAgro",
    description: "Launch as a one-person venture",
    position: "left",
    icon: <Icon_1 />,
  },
  {
    year: 2014,
    title: "First Grain Elevator Built",
    description: "+40,000 tons storage capacity",
    position: "right",
    icon: <Icon_2 />,
  },
  {
    year: 2019,
    title: "Rum Baba Bakeries Launch",
    description: "25 bakeries established in the region",
    position: "left",
    icon: <Icon_3 />,
  },
  {
    year: 2020,
    title: "Own Truck Fleet Acquired",
    description: "30 vehicles · 12 million kilometers covered",
    position: "right",
    icon: <Icon_4 />,
  },
  {
    year: 2021,
    title: "Kirsanov Terminal Expansion",
    description: "+35,000 tons · Connected to railway network",
    position: "left",
    icon: <Icon_5 />,
  },
  {
    year: 2024,
    title: "Eysk Port Terminal Opened",
    description: "90% of turnover now exported globally",
    position: "right",
    icon: <Icon_6 />,
  },
];

const SunAgroJourney: React.FC = () => {
  return (
    <section className="journey">
      <div className="journey__timeline">
{/* <div className="journey__header">
  <div className="journey__header-row">
    <h2 className="journey__title">
      Sun<span>A</span>gro Journey
    </h2>
    <p className="journey__subtitle">
      Since 2011, SunAgro has grown from a one-person initiative into a group of 7 companies operating across Russia.
    </p>
  </div>
</div> */}


        {timelineData.map((item, index) => (
          <div
            key={index}
            className={`journey__item journey__item--${item.position}`}
          >
            <StarIcon className="journey__star-icon" />
            <div className="journey__content">
              <div className="jorney__content-wrap">
                <div className="journey__icon">{item.icon}</div>
                <div className="journey__year">{item.year}</div>
              </div>

              <h3 className="journey__heading">{item.title}</h3>
              <p className="journey__description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SunAgroJourney;
