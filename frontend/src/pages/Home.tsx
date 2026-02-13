import Button from "../components/Buttons";
import FancyText from "../components/FancyText";
import Section from "../components/Sections";
import Shorten from "../components/ShortenUrl";

const Home = () => {
  const title = "Url Shortener";
  const subTitle = "Short Links & Analytics";
  const desc =
    "Easily convert your long URLs into short ones for free. Track link analytics and much more...";
  return (
    <div className="hero py-15 flex flex-col items-center gap-7 px-5 w-full max-w-6xl">
      <div className="hero-text text-center">
        <FancyText from="from-red-600" to="to-yellow-400" style="font-bold text-2xl">
          {title}
        </FancyText>
        <h2 className="font-bold text-3xl text-center">{subTitle}</h2>
      </div>
      <p className="text-center">{desc}</p>
      <Button style="w-full">Sign Up Now</Button>
      <Shorten />
      <Section title="Track URL" desc="Track your URL analytics easily" />
      <Button parentStyle="w-full">Track URL Clicks</Button>
      <Section
        title="Simple URL Shortener"
        desc="Allows for a simple conversion of long URLs into short ones for better email and social media posts, marketing and convenience"
      />
    </div>
  );
};

export default Home;
