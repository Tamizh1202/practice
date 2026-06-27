import Unpack from './_component/unpack'
import Details from './_component/secondComponent/Details';
import Bundle from './_component/thirdComponent/bundle';
import Stand from './_component/fourthComponent/stand';
import Review from './_component/fifthComponent/review'
export default function Unpck() {
  return (
    <main>
      <Unpack />
      <Details />
      <Bundle />
      <Stand />
      <Review />
    </main>
  );
}