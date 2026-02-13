import { RiLink } from "react-icons/ri";
import { CgCompress } from "react-icons/cg";
import Button from "./Buttons";
const Shorten = () => {
  return (
    <div className="shorten w-full border-2 px-5 py-3 rounded-lg">
      <p className="font-bold flex flex-row  items-center justify-center gap-2">
        <RiLink /> Shorten a Link
      </p>
      <form action="" className="flex flex-col gap-2">
        <label htmlFor="long" className="font-bold ">
          Long URL
        </label>
        <input
          type="text"
          name="long"
          id="long-url"
          placeholder="Paste long URL here"
          className="border-2 rounded-md px-2 py-2 border-gray-300 placeholder:text-gray-300 focus:border-green-400 outline-none tracking-wide"
        />
        <Button style="flex flex-row items-center justify-center gap-3">
          <CgCompress size={`1.5em`} />
          Shorten <CgCompress size={`1.5em`} />
        </Button>
      </form>
    </div>
  );
};

export default Shorten;
