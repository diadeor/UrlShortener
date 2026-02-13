import { RiLink } from "react-icons/ri";
import { CgCompress } from "react-icons/cg";
import Button from "./Buttons";
import { useState, useRef } from "react";
import usePost from "../hooks/usePost.tsx";

const Shorten = () => {
  const [formVisible, setFormVisible] = useState(true);
  const [error, setError] = useState("");
  const longUrlInput = useRef(null);
  const shortenApiUrl = `${import.meta.env.VITE_API_URL}/api/auth/sign-in`;
  const shortenPostReq = usePost(shortenApiUrl);
  const [shortUrl, setShortUrl] = useState("");

  const shortenUrlFunc = async (e: any) => {
    try {
      e.preventDefault();
      const longUrlValue = longUrlInput.current?.value;
      if (!longUrlValue.trim()) {
        setError("This field is required");
        return;
      } else {
        const dataObject = {
          username: "admin",
          password: "123456",
        };
        const { data, error } = await shortenPostReq(dataObject);
        if (error) {
          setError(error);
          return;
        } else {
          setFormVisible(false);
          setShortUrl(data.data.user.name);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="shorten w-full border-2 border-dotted border-black px-5 py-5 pt-3 rounded-lg flex flex-col bg-black/40 backdrop-blur-xs">
      <p className="font-bold flex flex-row  items-center justify-center gap-2 text-lg">
        <RiLink /> Shorten a Link
      </p>
      {!formVisible && (
        <div className="short-url flex flex-row gap-2 items-center justify-center w-full pt-5">
          <label htmlFor="short" className="font-bold ">
            Shortened URL
          </label>
          <input
            type="text"
            name="short"
            defaultValue={shortUrl}
            className="border-2 grow rounded-md px-2 py-2 border-gray-300 placeholder:text-gray-300 focus:border-green-400 outline-none tracking-wide"
            readOnly
          />
        </div>
      )}
      {formVisible && (
        <form action="" className="flex flex-col gap-2">
          <label htmlFor="long" className="font-bold ">
            Long URL
          </label>
          <input
            type="text"
            name="long"
            id="long-url"
            ref={longUrlInput}
            placeholder="Paste long URL here"
            className="border-2 rounded-md px-2 py-2 border-gray-300 placeholder:text-gray-300 focus:border-green-400 outline-none tracking-wide"
          />
          {error && <p className="bg-red-800 text-center rounded-md font-bold py-0.5">{error}</p>}
          <Button
            style="flex flex-row items-center justify-center gap-3"
            onClickFunc={shortenUrlFunc}
          >
            <CgCompress size={`1.5em`} />
            Shorten <CgCompress size={`1.5em`} />
          </Button>
        </form>
      )}
    </div>
  );
};

export default Shorten;
