import Cards from "./_component/cards/cards";
import Hover from "./_component/hover/hover"
import Grids from "./_component/grids/grids"
import Green from "./_component/green/green"
import ClutchSection from "./_component/clutch/clutch"
import Reading from "./_component/reading/reading"
import Top from "./_component/top/top";
export default function Practice() {
  return (
    <main>
      <Top />
      <Cards />
      <Hover />
      <Grids />
      <Green />
      <ClutchSection />  
      <Reading />
    </main>
  );
}