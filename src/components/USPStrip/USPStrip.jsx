import { uspItems } from "../../data/catalogData";
import { TruckIcon, RefreshIcon, ShieldIcon, PinIcon } from "../icons";
import "./USPStrip.scss";

const ICONS = {
  truck: TruckIcon,
  refresh: RefreshIcon,
  shield: ShieldIcon,
  pin: PinIcon,
};

export default function USPStrip() {
  return (
    <div className="usp-strip">
      {uspItems.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <div className="usp-strip__item" key={item.title}>
            <Icon />
            <div>
              <p className="usp-strip__title">{item.title}</p>
              <p className="usp-strip__subtitle">{item.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
