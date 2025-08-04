import { ContainerProps } from "../../types/global";


export default function Container({ children }: ContainerProps) {
  return (
    <div className="container">
      <div className="container__wrapper">
        {children}
      </div>
    </div>
  );
}
