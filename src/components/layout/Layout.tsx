import { LayoutProps } from "../../types/global";


export default function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout__container">
        {children}
      </div>
    </div>
  );
}
