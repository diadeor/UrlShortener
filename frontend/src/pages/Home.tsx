import Button from "../components/Buttons";
import FancyText from "../components/FancyText";
import Shorten from "../components/ShortenUrl";

const Home = () => {
  const title = "Url Shortener";
  const subTitle = "Short Links & Analytics";
  const desc =
    "Easily convert your long URLs into short ones for free. Track link analytics and much more...";
  return (
    <div className="hero py-15 flex flex-col items-center gap-5 px-5 w-full max-w-6xl">
      <div className="hero-text text-center">
        <FancyText from="from-red-500" to="to-yellow-500" style="font-bold text-2xl">
          {title}
        </FancyText>
        <h2 className="font-bold text-3xl text-center">{subTitle}</h2>
      </div>
      <p className="text-center">{desc}</p>
      <Button style="w-full">Sign Up Now</Button>
      <Shorten />
    </div>
  );
};

export default Home;
