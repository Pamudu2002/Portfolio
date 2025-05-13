import Image from "next/image";

const Avatar = () => {
  return <div className="hidden xl:flex xl:max-w-none">
    <Image
      src="/avatar3.png"
      alt="avatar"
      width={737}
      height={678}
      className="translate-z-0 w-full h-full brightness-90"
    />
  </div>;
};

export default Avatar;
