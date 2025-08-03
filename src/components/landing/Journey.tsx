

// Import your SVG icons
import Icon_1 from "../../assets/icon_1.svg?react";
import Icon_2 from "../../assets/icon_2.svg?react";
import Icon_3 from "../../assets/icon_3.svg?react";
import Icon_4 from "../../assets/icon_4.svg?react";
import Icon_5 from "../../assets/icon_5.svg?react";
import Icon_6 from "../../assets/icon_6.svg?react";
import StarIcon from "../../assets/Vector.svg?react";
import Layout from "../layout/Layout";

const Journey = () => {
  const timelineData = [
    {
      year: "2011",
      title: "Foundation of SunAgro",
      subtitle: "Launch as a one-person venture",
      icon: Icon_1,
      side: "left",
    },
    {
      year: "2014",
      title: "First Grain Elevator Built",
      subtitle: "+40,000 tons storage capacity",
      icon: Icon_2,
      side: "right",
    },
    {
      year: "2019",
      title: "Rum Baba Bakeries Launch",
      subtitle: "25 bakeries established in the region",
      icon: Icon_3,
      side: "left",
    },
    {
      year: "2020",
      title: "Own Truck Fleet Acquired",
      subtitle: "30 vehicles · 12 million kilometers covered",
      icon: Icon_4,
      side: "right",
    },
    {
      year: "2021",
      title: "Kirsanov Terminal Expansion",
      subtitle: "+35,000 tons · Connected to railway network",
      icon: Icon_5,
      side: "left",
    },
    {
      year: "2024",
      title: "Eysk Port Terminal Opened",
      subtitle: "90% of turnover now exported globally",
      icon: Icon_6,
      side: "right",
    },
  ];

  return (
    <div className="journey">
      <Layout>
        <div className="journey__header">
          <div className="journey__badge">Agriculture</div>
          <h2 className="journey__title">SunAgro Journey</h2>
          <p className="journey__description">
            Since 2011, SunAgro has grown from a one-person initiative into a
            group of 7 companies operating across Russia.
          </p>
        </div>

        <div className="journey__timeline">
          <div className="journey__line"></div>

          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`journey__item journey__item--${item.side}`}
            >
              <div className="journey__content">
                <div className={`journey__year journey__year--${item.side}`}>
                  {item.year}
                </div>
                <h3 className="journey__item-title">{item.title}</h3>
                <p className="journey__item-subtitle">{item.subtitle}</p>
              </div>

              <div
                className={`journey__connector journey__connector--${item.side}`}
              >
                <div className="journey__horizontal-line"></div>
              </div>

              <div className="journey__marker">
                <div className="journey__star">
                  <StarIcon />
                </div>
                <div className="journey__icon">
                  <item.icon />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Layout>
    </div>
  );
};

export default Journey;
