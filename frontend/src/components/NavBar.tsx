import Button from "./Buttons";

const NavBar = () => {
  return (
    <div className="nav bg-transparent text-black justify-center flex flex-row">
      <div className="content flex flex-row relative items-center px-5 py-4 w-full max-w-6xl border-b-2 border-dotted">
        <div className="logo font-bold text-2xl lg:text-3xl tracking-wider">URL</div>
        <ul className="second flex flex-row gap-5 pl-5 lg:text-lg">
          <li>Plans</li>
          <li>Features</li>
        </ul>
        <div className="last absolute right-5 flex flex-row gap-2">
          <Button>Log In</Button>
          <Button>Sign Up</Button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
